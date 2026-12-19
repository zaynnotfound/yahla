"""Yahla smoke tests.

Runs the real app in a real browser (Chromium, through Playwright) and checks
that every page and the main journeys work, in English and Arabic, on a laptop
and a phone screen. It needs no internet: calls to the AI server, fonts and
Stripe are blocked, so these tests check the app itself, not those services.

Run from the repository folder:
    pip install playwright
    python -m playwright install chromium
    python tests/smoke_test.py
"""
import asyncio, functools, http.server, os, socketserver, sys, threading
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROUTES = ["home", "story", "learn", "farm", "impact", "trial", "claims", "community", "ai",
          "refill", "pots", "plant", "shop", "orders", "start", "report", "ready",
          "priority", "passport", "mulch", "alerts", "potter", "about"]
VIEWPORTS = {"laptop": (1366, 860), "phone": (390, 844)}
results = []

def check(name, ok, detail=""):
    results.append((name, bool(ok), detail))
    print(("PASS " if ok else "FAIL ") + name + (f"  ({detail})" if detail and not ok else ""))

def serve():
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass
    handler = functools.partial(Quiet, directory=ROOT)
    httpd = socketserver.TCPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd, httpd.server_address[1]

async def new_page(browser, base, size):
    page = await browser.new_page(viewport={"width": size[0], "height": size[1]})
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)[:160]))
    # Keep the test offline and repeatable: block everything that is not the app itself.
    await page.route("**/*", lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())
    await page.goto(base + "/index.html#home")
    await page.wait_for_timeout(1200)
    return page, errors

async def pages_test(browser, base):
    for vname, size in VIEWPORTS.items():
        for lang in ["en", "ar"]:
            page, errors = await new_page(browser, base, size)
            if lang == "ar":
                await page.evaluate("document.querySelector('[data-lang=ar]')?.click()")
                await page.wait_for_timeout(500)
                check(f"{vname} Arabic switches to right-to-left", await page.evaluate("document.documentElement.dir") == "rtl")
            bad = []
            for r in ROUTES:
                await page.evaluate(f"location.hash='#{r}'")
                await page.wait_for_timeout(350)
                info = await page.evaluate("""(()=>{const v=document.getElementById('view')||document.body;
                  return {len:(v.innerText||'').trim().length, over:document.documentElement.scrollWidth>innerWidth+2,
                          undef:/undefined|NaN|\\[object Object\\]/.test(v.innerText||'')}})()""")
                if info["len"] < 40 or info["over"] or info["undef"]:
                    bad.append(f"{r}:{info}")
            check(f"{vname} {lang}: all {len(ROUTES)} pages show content, fit the screen, no 'undefined'", not bad, "; ".join(bad))
            check(f"{vname} {lang}: no JavaScript errors", not errors, "; ".join(errors[:3]))
            await page.close()

ORDERS_JS = "(()=>{const s=JSON.parse(localStorage.yahla3||'{}');return (s.demo?s.demoData:s.data)||{orders:[]}})()"

async def order_test(browser, base):
    page, errors = await new_page(browser, base, VIEWPORTS["laptop"])
    before = await page.evaluate(ORDERS_JS + ".orders.length")
    await page.evaluate("location.hash='#shop'"); await page.wait_for_timeout(600)
    await page.select_option("select[name=loc]", "Liwa")
    await page.fill("input[name=qM]", "2")
    await page.dispatch_event("input[name=qM]", "input")
    await page.click("[data-oact=checkout]"); await page.wait_for_timeout(600)
    pay = await page.query_selector("[data-oact=pay]")
    check("checkout opens the payment step", pay)
    if pay:
        await pay.click(); await page.wait_for_timeout(1600)
    after = await page.evaluate(ORDERS_JS + ".orders.length")
    check("a paid order is saved (demo payment)", after == before + 1, f"{before}->{after}")
    check("after paying, the app opens the Orders page", await page.evaluate("location.hash") == "#orders")
    o = await page.evaluate("JSON.stringify(" + ORDERS_JS + ".orders[0].items)")
    check("the order holds 2 medium clay pots", '"size":"M"' in o and '"qty":2' in o, o)
    check("order journey: no JavaScript errors", not errors, "; ".join(errors[:3]))
    await page.close()

async def refill_test(browser, base):
    page, errors = await new_page(browser, base, VIEWPORTS["phone"])
    await page.evaluate("location.hash='#refill'"); await page.wait_for_timeout(700)
    txt = await page.evaluate("document.getElementById('view').innerText")
    check("Refill page lists pots to water on a phone", len(txt) > 100)
    await page.evaluate("location.hash='#story'"); await page.wait_for_timeout(700)
    txt = await page.evaluate("document.getElementById('view').innerText")
    check("Heritage and Future page shows Al Dhafra's story", "Dhafra" in txt)
    check("Refill and story on a phone: no JavaScript errors", not errors, "; ".join(errors[:3]))
    await page.close()

async def main():
    httpd, port = serve()
    base = f"http://127.0.0.1:{port}"
    async with async_playwright() as p:
        kw = {"args": ["--no-sandbox"]}
        if os.environ.get("CHROME_PATH"):
            kw["executable_path"] = os.environ["CHROME_PATH"]
        browser = await p.chromium.launch(**kw)
        await pages_test(browser, base)
        await order_test(browser, base)
        await refill_test(browser, base)
        await browser.close()
    httpd.shutdown()
    failed = [r for r in results if not r[1]]
    print(f"\n{len(results) - len(failed)} of {len(results)} checks passed")
    sys.exit(1 if failed else 0)

if __name__ == "__main__":
    asyncio.run(main())
