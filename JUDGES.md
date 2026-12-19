# Yahla · يحلة: for judges

Everything the judges need, in one file. **Team Terra Nexus: Zayn and Arush (Year 7). Tatweer Hackathon Edition 2, Track 1: Environment.**

| | |
|---|---|
| **Live app** (no sign-up) | https://zaynnotfound.github.io/yahla/ |
| **Presentation video** | https://drive.google.com/file/d/1jW5BKtPK0b3r0BW9XKnLVH4_KwADmUPf/view?usp=sharing |
| **Tester videos** (2 testers) | https://drive.google.com/drive/folders/1WEntLAioC3CUg9x0ud_rhVFbcEiNrYYX?usp=sharing |
| **Partnership proof** | [Signed letter from Neovolt Electromechanical Services, Sharjah](docs/partnership/README.md): technical partner for the pilot (19 Dec 2026) |
| **Survey** | [23 responses, results and what we learned](README.md#survey-23-responses-google-form) |
| **Automated tests** | [`tests/smoke_test.py`](tests/smoke_test.py): 18 of 18 checks pass |
| **How we built it** | [CHANGELOG.md](CHANGELOG.md): day by day, from our commit history, and what testing changed |

## 1. Hardware

**The hardware is a clay pot.** Yahla's working system is a buried, unglazed clay pot (the Emirati *yahla*) beside each young plant, with chopped palm-frond mulch on top. It needs no electricity, pump or pipes. The app plans when to refill each pot.

- **Photos:** the clay pot, and how it is buried, are on the app's **How Yahla Works** page and in the [Screenshots](README.md#screenshots).
- **Not built yet:** a **smart cap sensor** that reports how full each pot is. The app is already sensor-ready: every level check is recorded as "Smart cap sensor" or "By hand". Our technical partner [Neovolt](docs/partnership/README.md) will help design, build and safety-check it for the pilot.
- **Our own four-pot trial** has not been run yet. The Trial Lab shows the design and a clearly labelled simulated example.

## 2. How it works: data flow

```mermaid
flowchart LR
  G["Grower's phone<br/>(the Yahla web app)"]
  LS[("Browser storage<br/>farms, pots, refills,<br/>checks, trial records, orders")]
  OM["Open-Meteo<br/>live Liwa forecast<br/>and evaporation (ET0)"]
  R["Refill plan<br/>(rule-based, in app.js)"]
  W["Cloudflare Worker"]
  AI["Workers AI<br/>Ask Yahla"]
  S["Stripe<br/>(test mode)"]
  WA["WhatsApp<br/>(ready-made message)"]

  G <--> LS
  OM -- "temperature, rain,<br/>evaporation" --> R
  LS -- "tree type and age,<br/>days since refill" --> R
  R -- "which pots to refill today" --> G
  G -- "question + farm summary" --> W --> AI
  G -- "order clay pots" --> W -- "checkout" --> S -- "back to the app" --> G
  G -- "share a reminder" --> WA
```

**How the refill plan works:** each pot's daily water use = a base amount for the plant type × an age factor (young plants use less) × a **weather factor** from the day's real evaporation (ET0) in Liwa from Open-Meteo. The app subtracts that from the pot since its last refill. A level the grower **measured** always beats an estimate; without a measurement the level is labelled **Estimate**. The code is in [`app.js`](app.js) (`useL`, `wf`, `loadWx`, `potState`).

**How the data is structured**

| Where | What is stored |
|---|---|
| Browser `localStorage`, key `yahla3` | `data`: the grower's own farms, pots, refill log, level checks, plant checks, trial records and pot orders. `demoData`: the separate sample farm used in Demo mode. Settings: language, Demo mode, role. |
| Open-Meteo (read only) | Today's and the next 5 days' temperature, rain, wind and evaporation (ET0) for Liwa. If it cannot be reached, the app says so and shows labelled demo weather. |
| Cloudflare Worker | Ask Yahla questions (`/chat`) and Stripe test checkout (`/pay/session`, `/pay/check`). Shared with our Liwa Box project; Stripe live keys are refused. |

## 3. Technical notes

| File | What it does |
|---|---|
| [`index.html`](index.html) | The page shell: loads the app, styles and translations. |
| [`app.js`](app.js) | The whole app (about 900 lines): routing between 23 pages, the refill plan, records, Trial Lab, Water Impact, ordering, Ask Yahla and the potter view. |
| [`i18n.js`](i18n.js) | Every word in English and Arabic; the Arabic version is fully right to left. |
| [`style.css`](style.css) | The design: blue, terracotta and green, with a faint *Sadu* weave behind every page. |
| [`config.js`](config.js) | One line: the address of our Cloudflare Worker. |
| [`tests/smoke_test.py`](tests/smoke_test.py) | Opens the real app in a real browser and runs 18 checks. |
| `img/`, `screenshots/`, `docs/` | Images, the logo, screenshots, the demo GIF, survey forms and data, and the partnership letter. |

**Safety:** all user and AI text is escaped before it is shown (`esc` in `app.js`), and Stripe runs in test mode only.

**Run it yourself**

1. **No install:** open https://zaynnotfound.github.io/yahla/. Demo mode starts on; turn it off in Settings to see only your own records.
2. **On your computer:** download this repository, run `python3 -m http.server 8000` in its folder and open http://localhost:8000.
3. **Run the tests:** `pip install playwright`, `python -m playwright install chromium`, then `python tests/smoke_test.py`. Expected: `18 of 18 checks passed`.
4. **Potter demo sign-in:** `alain.clay` / `clay` (a sample account).
5. **Stripe test card:** `4242 4242 4242 4242`, any future date, any CVC. No real money moves.

**Why the Stripe page says "Liwabox sandbox":** Yahla and our Track 2 project, [Liwa Box](https://github.com/zaynnotfound/liwabox), share one Stripe test account and one Cloudflare Worker, so the same test keys handle both apps' payments. Stripe shows the shared test account's name, and it can only be changed after a real Stripe account is activated. Every Yahla checkout still lists Yahla clay pots and the delivery region, and no real money moves.

## 4. Novelty: what is new, and where to see it

| What is new | Where to see it |
|---|---|
| **A heritage object as modern irrigation:** the Emirati *yahla* clay jar, made by local potters, buried at the roots with free palm-frond mulch. Imported "olla" pots cost about AED 200 each and come with no help knowing when to refill. | How Yahla Works and Heritage & Future in the app · [How Yahla is different](README.md#how-yahla-is-different) |
| **A refill plan that follows the real Liwa weather:** live evaporation (ET0) from Open-Meteo changes how fast each pot empties, so growers refill only when needed. | My Farm → Water Guardian · `useL`, `wf` and `loadWx` in [`app.js`](app.js) |
| **Honest numbers:** every figure is labelled Measured, Calculated, Projected or Estimate, and demo data is always marked Simulated. The app never claims to have measured something it did not. | Water Impact and Claims & Evidence in the app · [Honest numbers](README.md#honest-numbers) |
| **A Trial Lab that anyone can repeat:** four conditions (traditional watering, clay pot, pot with palm mulch, salty water), daily records and CSV export, so the saving can be proved or disproved. | Trial Lab in the app · [Testable claims](README.md#testable-claims) |
| **Ask Yahla:** an AI helper that answers in Arabic or English using the grower's own farm records. | Yahla AI in the app |

## 5. What is real, and what is simulated

| Real and live | Sample or simulated |
|---|---|
| The web app and all its pages, in English and Arabic | **Demo mode** (on at first): the sample farm, gardens, potters, orders and trial numbers are invented and marked **Simulated** |
| The live Liwa weather and evaporation (Open-Meteo) and the refill plan built from it | **Water Impact's four-pot trial** is a simulated example; our own trial has not been run yet |
| Your own farms, pots, refills and checks once Demo mode is off (saved in your browser) | **Pot levels** without a measurement are estimates, and labelled so |
| Ask Yahla (Cloudflare Workers AI) | **The smart cap sensor** is planned, not built |
| Stripe checkout in **test mode** (a real Stripe page; no real money moves) | **Potters** in the app are sample shops; no potter has been contacted yet |
| WhatsApp sharing (opens a ready-made message) | **Automatic WhatsApp alerts** are not connected |
| The signed partnership letter, the 23-response survey and the 2 tester videos | **The 60–70% water saving** comes from published studies, not from our own measurements |

**Honest status:** Yahla is a working app with a confirmed technical partner for the pilot. We have not yet field-tested it in Liwa.
