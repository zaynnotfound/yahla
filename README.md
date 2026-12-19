<p align="center"><img src="img/logo-512.png" alt="Yahla logo: a clay pot buried in desert soil, a green seedling growing from it and water seeping to the roots" width="170"></p>

# Yahla · يحلة

**Every drop to the root.** Yahla brings back the Emirati clay water jar as a simple watering system for young trees, new plantings, nurseries, school gardens and community gardens. An unglazed clay pot is buried beside the plant and releases water slowly underground. Chopped palm-frond mulch cuts evaporation, and a forecast-based plan tells growers which pots to refill, and when.

**Tatweer Hackathon Edition 2 · Track 1: Environment ("Protecting Al Dhafra's water and nature")**
Team Terra Nexus: Zayn and Arush (Year 7)

## Links and evidence

| What | Link |
|---|---|
| **Live app** (no sign-up) | https://zaynnotfound.github.io/yahla/ |
| **Presentation video** | [Watch on Google Drive](https://drive.google.com/file/d/1jW5BKtPK0b3r0BW9XKnLVH4_KwADmUPf/view?usp=sharing) |
| **Tester videos** (2 testers) | [Folder](https://drive.google.com/drive/folders/1WEntLAioC3CUg9x0ud_rhVFbcEiNrYYX?usp=sharing) · [Tester 1, home gardener](https://drive.google.com/file/d/1R30j7Wlu2UsJRC2VlZYTziOekDlbl0Zx/view?usp=drive_link) · [Tester 2, community gardener](https://drive.google.com/file/d/1JylHXeXn-xL5eOPYs-14w--pe9DnZLPj/view?usp=sharing) |
| **Survey** (23 responses) | [Results and what we learned](#survey-23-responses-google-form) · [form questions](docs/survey-form-1.png) ([2](docs/survey-form-2.png), [3](docs/survey-form-3.png), [4](docs/survey-form-4.png)) · [all responses (no names or emails)](docs/yahla-survey-responses.xlsx) |
| **Partnership proof** | [Signed letter from Neovolt Electromechanical Services, Sharjah](docs/partnership/README.md): our technical partner for the pilot (19 Dec 2026) |
| **Automated tests** (18 of 18 pass) | [`tests/smoke_test.py`](tests/smoke_test.py) · [what they check](#automated-tests) |
| **Scientific sources** | [Sources](#sources) and the app's Claims & Evidence page |
| **Screenshots** | [All screens](#screenshots), taken from the live app on 19 December 2026 |

**A quick look at the live app:**

![Yahla: a tour of the home, Heritage & Future, My Farm, Water Guardian, Water Impact, Trial Lab, Claims & Evidence, ordering and Arabic screens](docs/yahla-demo.gif)

## For judges: where to find each criterion

**Start here: [JUDGES.md](JUDGES.md)** has everything in one file: how the data flows, technical notes, what is new, and what is real or simulated.

| Criterion | Where to look |
|---|---|
| 1. Impact and value to the community | [What we protect](#what-we-protect-what-threatens-it-and-how-yahla-helps), [Who in Al Dhafra could benefit](#who-in-al-dhafra-could-benefit-to-be-validated), the app's Water Impact page |
| 2. Relevance to the challenge | Al Dhafra's groundwater problem ([Sources](#sources)), [Who Yahla is for](#who-yahla-is-for-and-who-it-is-not-for) and [Heritage and future](#heritage-and-future-yahlas-story-in-al-dhafra) |
| 3. Feasibility of implementation | [What it costs](#what-it-costs), [Deployment and maintenance](#deployment-and-maintenance), Plan my farm in the app |
| 4. Readiness of the solution | The live app, the [2-minute tour](#2-minute-tour), [What the app does](#what-the-app-does) and [Automated tests](#automated-tests) (18 of 18 checks pass) |
| 5. Scalability after the hackathon | [Scalability](#scalability) |
| 6. Falsifiability and evidence | [Testable claims](#testable-claims), [Claims & Evidence](#claims--evidence), [User testing](#user-testing) (2 testers on video, 23 survey responses) |
| 7. Repo documentation and completeness | This README, [Links and evidence](#links-and-evidence), [Screenshots](#screenshots), [Run it yourself](#run-it-yourself) and [Automated tests](#automated-tests) |
| Bonus: Partnership | [Neovolt Electromechanical Services, Sharjah](docs/partnership/README.md) confirmed in a signed, stamped letter that it is working with us as the technical partner for the Yahla pilot (19 Dec 2026) |

### 2-minute tour

1. Open https://zaynnotfound.github.io/yahla/ and tap **60-second demo** for a guided tour. Demo mode (sample data, clearly labelled) is on.
2. **My Farm:** tap **I filled it** on a pot that needs a refill, and see the live Liwa weather.
3. **Plan my farm:** enter a number of trees and tap **Make my plan** to get pots, refill interval, mulch and cost.
4. **Order clay pots:** choose your delivery region (flat AED 30 delivery anywhere in the UAE), a potter and sizes, then tap **Pay with Stripe**. This opens Stripe's real checkout in **test mode**: use card `4242 4242 4242 4242`, any future date and any CVC (no real money moves). Or tap "Or use a demo payment instead".

   **Why the Stripe page says "Liwabox sandbox":** Yahla and our Track 2 project, [Liwa Box](https://github.com/zaynnotfound/liwabox), share one Stripe test account and one Cloudflare Worker, so the same test keys handle both apps' payments. Stripe shows the shared test account's name, and it can only be changed after a real Stripe account is activated. Every Yahla checkout still lists Yahla clay pots and the delivery region, and no real money moves.
5. Switch to **Potter** at the top and sign in as `alain.clay` / `clay`. Accept the order, then mark it made and delivered.
6. Switch back to **Farmer** and tap **Install pots**: each pot joins the farm with its own ID.
7. Open **Heritage & Future** for Yahla's story in Al Dhafra, then **Claims & Evidence**, then tap **عربي** to see the whole app in Arabic, right to left.

## Heritage and future: Yahla's story in Al Dhafra

The app's **Heritage & Future** tab tells the story behind Yahla, in English and Arabic, with sources:

- **The past:** the *yahla*, the light clay jar Emirati families used to carry water (made from Julfar clay in today's Ras Al Khaimah); Liwa Oasis, the ancestral home of the Bani Yas; summers of pearl diving and date harvests; the move from Liwa to Abu Dhabi in the 1790s; and the date palm, whose every part was used and whose traditions UNESCO inscribed in 2019 in a joint file led by the UAE.
- **Today:** Al Dhafra covers about 70% of Abu Dhabi emirate, and its groundwater is pumped about 20 times faster than it refills.
- **How Yahla carries this forward:** the same porous clay jar, palm fronds reused as mulch, old wisdom checked with new evidence, and Arabic first.
- **The future:** a school garden pilot in Al Dhafra, local potters and young people's jobs, the UAE Water Security Strategy 2036 (cut total water demand by 21%), and Sheikh Zayed's green legacy. This is our vision; no one is a partner yet.

**Design.** The app's colours come from Al Dhafra: deep water blue leads, heritage terracotta is for the clay pot, and date-palm green marks growing and confirming actions, on desert ivory with Liwa sand details. A faint *Sadu* weave, the traditional Bedouin pattern of diamonds, triangles and zigzags, runs behind every page. The logo shows the idea in one picture: a clay pot buried in desert soil, a seedling growing from it and water seeping to the roots.

## Screenshots

All screenshots are from the live app (version 29) on 19 December 2026, in Demo mode (sample data, clearly labelled "Simulated"). The weather shown is the real Open-Meteo forecast for Liwa that day.

**Home**
![Yahla home page: Every drop to the root](screenshots/home.jpg)

**Heritage & Future: Yahla's story in Al Dhafra**
![Heritage and Future page: Rooted in Al Dhafra, growing for its future](screenshots/heritage.jpg)

**Who Yahla is for**
![Who Yahla is for: young trees, new plantings, nurseries, school and community gardens; not mature date palms](screenshots/who-its-for.jpg)

**Clay pot, drip or hand watering? (a fair comparison)**
![Comparison table of hand watering, drip irrigation and a buried clay pot](screenshots/comparison.jpg)

**My Farm: water saved, today's watering list with "I filled it", and live Liwa weather**
![My Farm dashboard](screenshots/my-farm.jpg)

**Water Guardian: the refill plan from the Liwa forecast**
![Water Guardian page with the 5-day Liwa forecast and evaporation](screenshots/water-guardian.jpg)

**Water Impact: the four-pot trial (simulated example)**
![Water Impact page comparing traditional watering, clay pot, and clay pot with palm mulch](screenshots/water-impact.jpg)

**Trial Lab: our experiment design and daily records**
![Trial Lab page with the four conditions and the record form](screenshots/trial-lab.jpg)

**Claims & Evidence: every claim with its source, date and location**
![Claims and Evidence page](screenshots/claims-evidence.jpg)

**Order clay pots, then pay by card (Stripe test mode)**
![Order clay pots page with potter and pot sizes](screenshots/order-pots.jpg)
![Pay by card window: Pay with Stripe, or a demo payment](screenshots/checkout.jpg)

**The whole app in Arabic, right to left**
![My Farm in Arabic](screenshots/arabic.jpg)

**On a phone**

<img src="screenshots/phone.jpg" alt="Water Guardian on a phone with the live Liwa weather" width="300">

## Who Yahla is for (and who it is not for)

Yahla is for **young trees, new plantings, nurseries, school gardens and community gardens**, which are often watered by hand or hose. **It is not designed for mature date palms.** A mature palm needs far more water than one clay pot holds, and large farms are better served by well-managed drip irrigation.

**Yahla has not been field-tested in Liwa.** No farms, schools, nurseries or potters are partners. Places named in the app are possible future opportunities that still need to be checked.

## Clay pot, drip or hand watering? (a fair comparison)

| | Hand or hose | Drip irrigation | Buried clay pot |
|---|---|---|---|
| How water reaches the roots | On the surface, by hand | Pipes and emitters near the roots, usually on a timer | Seeps underground through the clay as the soil dries |
| Installation | A hose or watering can | Pipes, emitters, a filter and water pressure; needs planning | Dig a hole and bury one pot per plant; no pipes or power |
| Maintenance | Daily time and effort | Check for clogged emitters and leaks; clean the filter | Refill every few days; check for cracks and salt crust |
| Best suited for | Very small or temporary plots | Farms, orchards, mature palms, large areas | Young trees and small plantings, especially without drip |
| Water efficiency | Much can be lost to evaporation and drainage in hot sand | Highly efficient when designed and run well | Studies outside the UAE report large savings vs conventional watering, similar to well-run drip |
| Salty water | Salt can build up at the surface | Works with care; emitters can clog | **Unknown for Liwa.** Salt may clog the clay. This is a hypothesis we are testing, not a benefit. |

Drip is a proven method. Yahla is not a replacement for drip on farms.

## What we protect, what threatens it, and how Yahla helps

| | |
|---|---|
| **What we protect** | Al Dhafra's groundwater. Young palms, ghaf and sidr trees depend on water pumped from aquifers that refill very slowly. |
| **What threatens it** | Water lost before it reaches the roots. On sandy soil in summer heat, surface watering evaporates or drains past the roots, so farms pump far more than plants use. |
| **How Yahla reduces the harm** | A buried clay pot releases water slowly underground, palm-frond mulch cuts evaporation, and a forecast-based refill plan avoids wasted trips. |

## How the app is organised

Seven sections: **Home** (what Yahla is, in 3 steps), **How Yahla Works**, **My Farm** (Overview, Water Guardian, Pots, Plant check, Pots & orders), **Water Impact** (the four-pot trial compared over the same days, farm impact and a downloadable environmental report), **Trial Lab** (experiment design, daily records, CSV), **Claims & Evidence** and **Yahla AI**. Community, Plan my farm and About are in the side menu. Every figure is labelled **Verified**, **Estimated**, **Projected** or **Simulated**.

**Demo mode uses simulated data.** The sample farms, gardens, potters, orders and trial numbers are invented to show how the app works. They are clearly marked "Simulated" and are **not experimental results**. Turn Demo mode off to see only your own records.

## Claims & Evidence

The Claims & Evidence page separates: (1) established scientific research, (2) documented regional challenges, (3) Yahla's own experimental findings (shown only from real trial records; there are none yet), (4) hypotheses still being tested and (5) limitations and future research. Each claim shows its source, date and where the research was done.

## Partner

**Neovolt Electromechanical Services, Sharjah** has confirmed in a signed, stamped letter that it is working with Team Terra Nexus as the **technical partner for the Yahla pilot**. If the project goes ahead, Neovolt will advise on and help build and safety-check the electrical and mechanical parts, starting with our planned smart cap sensor, and support installing the pilot units. Scope, timeline and any costs will be agreed in writing before the pilot starts, and Neovolt is happy for the judges to contact them.

[See the signed letter (19 December 2026)](docs/partnership/README.md)

## How Yahla works as a service

The ordering and potter screens are a **demonstration** of how a future service could work. The potters are samples; there are no real orders or partnerships, and card payments run in Stripe test mode, so no real money moves. Yahla is a working model with two kinds of users. Use the **"Use Yahla as: Farmer | Potter"** bar at the top to switch.

| Step | Who | What happens in the app |
|---|---|---|
| 1. Plan | Farmer | **Plan my farm** works out how many pots, the refill interval, mulch, water saving and cost. |
| 2. Order | Farmer | **Order clay pots**: choose a farm, a potter and pot sizes (Small 6 L, Medium 10 L, Large 14 L). Stock limits, a price summary and delivery. **Card payment through Stripe** (a licensed payment provider) in test mode: the farmer pays on Stripe's secure page, Yahla never sees the card number, and the order is placed only after Stripe confirms payment. A labelled demo payment is also available. |
| 3. Make and deliver | Potter | **Potter studio** (demo sign-in `alain.clay` / `clay` or `heritage.pots` / `clay`): accept orders, mark them as made and delivered, edit prices and stock, and see earnings. Potters keep 95%; Yahla keeps 5%. |
| 4. Track | Farmer | **My orders** shows each order moving through Ordered, Accepted, Pots made, Delivered and Installed. Orders can be cancelled before the potter accepts them, and stock is returned. |
| 5. Install | Farmer | One tap on **Install pots** adds every pot to the farm with its own tree and pot ID, and records the first fill. |
| 6. Water and save | Farmer | **Today's watering**, the Liwa forecast, alerts, **Results**, **Trial Lab** and the **Farm passport** take over from here. |

## What the app does

| Section | What it does |
|---|---|
| **Dashboard** | The main working screen: water saved (calculated and measured), trees, pots and mulch; today's watering list with a one-tap "I filled it"; live Liwa weather and evaporation; a weekly chart of traditional vs Yahla water use; pot status; alerts; recent activity; and a Trial Lab summary. |
| **My pots** | Register pots (unique pot ID, tree, capacity, installation and last refill), log refills and level checks, see each pot's profile and history. Status is green, amber or red, with the reason shown. |
| **Refill plan** | Live Liwa weather (temperature, humidity, wind, rain chance, evaporation) from Open-Meteo, today's checks, a 5-day schedule, weather alerts, and a WhatsApp share of the list. |
| **Impact** | Traditional vs Yahla water by day, week or month, per farm and for the whole community, with weekly charts. Farmers add measured results. |
| **Trial Lab** | Our four-condition trial: A traditional, B clay pot, C clay pot + palm mulch, D salinity. Comparison charts, plain-language findings (only after 3+ observations each), "What we learned", CSV download. |
| **Plan my farm** | Enter a farm's details and get a plan card: pots, refill interval, mulch, water saving and next steps. Print or save as PDF, share on WhatsApp, or add the farm. |
| **Farm passport** | A printable, shareable impact report for each farm. |
| **Palm waste** | Calculates mulch from dry fronds, with every formula shown and editable. |
| **Alerts** | Refill checks, heat and rain warnings, trial reminders and the weekly report, with "Mark done" and notification preferences. |
| **Ask Yahla** | A chat panel that opens from the side of every page. Answers questions in Arabic or English using the farm's records (Cloudflare Workers AI). When it can't connect, a clearly labelled rule-based helper answers instead. |
| **How it works** | The idea in pictures, 3 steps, costs, the palm-waste calculator and real pottery studios. |
| **Demo mode and 60-second demo** | A Demo mode switch loads clearly labelled sample data, kept separate from real records. The 60-second demo walks through the core journey with no sign-up. |
| **Tips** | Every page has a short tip in plain words. |
| **Accessibility** | One-tap English/Arabic with full right-to-left layout, larger text (A+), skip link, keyboard support, phone layout, and an offline simulation that explains what still works. |

## Honest numbers

Every figure is tagged **Measured** (recorded by a farmer with a meter or bucket), **Calculated** (refill log vs the farm's usual watering) or **Projected** (a calculated rate extended to a year). Pot levels without a manual check are labelled estimates. Yahla has no sensors, and the app never claims to have measured soil moisture or plant health.

**About the saving estimate:** published studies report savings of about **60–70%** compared with conventional watering (see Sources). "Plan my farm" can show a higher estimate because it compares a buried pot with the farm's own current daily watering; that figure is labelled Estimated, and only a measurement can confirm it.


## Our plan vs this app (honest status)

| Plan item | In this app |
|---|---|
| Yahla clay pot + palm-frond mulch | Yes: ordering from potters, installing, mulch calculator |
| Smart cap sensor | **Sensor-ready, not built yet.** Our technical partner [Neovolt](docs/partnership/README.md) will help design and build it for the pilot. A level check can be recorded as "Smart cap sensor" or "By hand", and the app shows which. Without a reading, levels are labelled estimates. |
| AI refill forecast | A **rule-based forecast** (tree type and age, days since filling, live Liwa evaporation from Open-Meteo), plus Yahla AI answers using the farm's records |
| WhatsApp alerts in Arabic and English | **WhatsApp sharing**: the app opens a ready-made message. Automatic sending is not connected. |
| AI plant check | **Plant check** from the signs the farmer ticks + pot records, with an AI tip. The photo is saved but not analysed. |
| Success measure: litres saved | Yes: calculated, measured (farmer records) and projected, always labelled |
| Success measure: refill visits saved | Yes: "watering jobs saved" = daily waterings needed vs pot refills logged |
| Success measure: testers can use it without help | Two testers were filmed using the app (see **User testing** below) |

## User testing

Two people used the working app while we filmed them.

| Who tested | Video | What they tried | What worked |
|---|---|---|---|
| Tester 1, local home gardener | [Watch](https://drive.google.com/file/d/1R30j7Wlu2UsJRC2VlZYTziOekDlbl0Zx/view?usp=drive_link) | The Ask Yahla AI chatbot and My Farm | My Farm |
| Tester 2, community gardener | [Watch](https://drive.google.com/file/d/1JylHXeXn-xL5eOPYs-14w--pe9DnZLPj/view?usp=sharing) | Water status and the refill plan | A clear idea of what needs attention |

**What we changed after testing:** we strengthened the AI chatbot and improved accessibility.
**Next:** run more trials, starting with our four-pot home experiment (no real trial records yet).


### Survey: 23 responses (Google Form)

A one-minute anonymous survey: "Yahla: would you water young plants with a clay pot?" These 23 people answered questions about the idea; they are not counted as hands-on testers.

| Question | What people answered (out of 23) |
|---|---|
| Do you water plants or young trees? | 9 every day, 11 a few times a week, 3 rarely |
| How do you water them? (choose all) | Watering can or bucket **14** · Hose **8** · Someone else **1** · Drip irrigation **0** |
| Hardest part in the UAE heat? (choose all) | It takes time every day **12** · Forgetting to water **7** · Plants dry out too quickly **7** · Too much water is wasted **3** |
| Had you heard of the yahla before? | **None said yes**: 10 no, 13 not sure |
| Would you use a buried clay pot for young plants? (1 = definitely not, 5 = definitely yes) | Average **4.2**. 22 of 23 chose 4 or 5 |
| How useful is an app that says which pot to refill? (1 to 5) | Average **4.4**. 22 of 23 chose 4 or 5 |
| How much would you pay for one pot (lasts about 3 years)? | **22 chose under AED 20**, 1 would not buy one. Nobody chose AED 20 to 40 or more |
| Where would you use a yahla? (choose all) | Home garden or balcony **14** · Community garden **5** · School garden **4** · Farm (young trees) **2** · Nursery **1** |
| Which emirate? | Dubai 9 · Sharjah 7 · Another emirate 4 · Abu Dhabi (incl. Al Dhafra) 1 · Outside the UAE 1 · No answer 1 |

**What we learned**

- **The idea is wanted.** 22 of 23 would use a clay pot and 22 of 23 found the refill app useful. Nobody uses drip at home; almost everyone waters by hand, and saving daily time matters more to them than saving water.
- **The heritage is being forgotten.** Not one person was sure they had heard of the yahla. This is why the app has a Heritage & Future story.
- **Price is our biggest challenge.** People want a pot under AED 20, but UAE shop prices are about AED 20 to 75 (see [What it costs](#what-it-costs)). Next, we will ask local potters about a small pot under AED 20, and school or community bulk orders.
- **Most answers came from Dubai and Sharjah homes, and only 1 from Abu Dhabi.** We still need answers from Al Dhafra growers.

**What the comments asked for, and where it stands**

| Comment | Status |
|---|---|
| What happens if the water is salty? Salt may build up on the pot and need cleaning (3 people) | Already our open question: the Trial Lab has a salt-water test (condition D). Cleaning is added to our maintenance notes as a next step |
| A sensor that shows the water level in the pot | Planned: the app is sensor-ready (see [Our plan vs this app](#our-plan-vs-this-app-honest-status)) |
| A pot that holds at least a week of water | The Large pot (14 L) and "Plan my farm" refill interval; to check in our trial |
| What if groundwater is very high? The pot may not release water or may float (2 people) | New concern; we will add it to the trial plan |
| Automation for big farms | Not our focus: Yahla is for young plants and small gardens; large farms are better served by drip |

Evidence: [form questions](docs/survey-form-1.png) ([2](docs/survey-form-2.png), [3](docs/survey-form-3.png), [4](docs/survey-form-4.png)) · [all 23 responses, no names or emails](docs/yahla-survey-responses.xlsx)

## Automated tests

Yahla comes with its own tests, so anyone can check in about a minute that it works. [`tests/smoke_test.py`](tests/smoke_test.py) opens the real app in a real browser and runs **18 checks**:

- **Every page works.** All 23 pages are checked in English and Arabic (right-to-left), on a laptop screen and a phone screen. Each page must show content, fit the screen, show no "undefined" and throw no JavaScript errors.
- **Ordering clay pots works from start to finish.** The test orders 2 medium pots, pays (demo payment) and checks that the order is saved with the right pots and that the Orders page opens.
- **The farmer's pages work on a phone.** The Refill page lists the pots to water, and Heritage & Future tells Al Dhafra's story, with no errors.

The tests run offline (the AI server, weather, fonts and Stripe are blocked), so they check the app itself and give the same result every time.

```bash
pip install playwright
python -m playwright install chromium
python tests/smoke_test.py
```

Last run, 19 December 2026: **18 of 18 checks passed.**

## Testable claims

Each claim says how we will test it and what result would prove us wrong. None has been tested by us yet; our own trial results will appear in the app's Trial Lab and on this page.

| # | Claim | How we test it | It is wrong if |
|---|---|---|---|
| 1 | A young plant watered by a buried clay pot under palm-frond mulch (pot C) needs **at least 50% less water** than the same plant watered on the surface every day (pot A), over 14 days in the same sun and sandy soil. | Trial Lab, four identical pots: record the litres added to each pot every day and the plant's condition. | Pot C uses more than half of pot A's water, or its plant is in clearly worse condition. |
| 2 | Palm-frond mulch saves water on its own: pot C (clay pot + mulch) needs **less water than pot B** (clay pot only). | The same trial: compare litres added to B and C. | C needs the same or more water than B. |
| 3 | A buried pot needs refilling only **every 4 to 8 days** in Liwa winter weather, instead of daily watering. | Log every refill date in the app for two weeks. | Pots need refilling every 1 to 2 days. |
| 4 | Salty water slows the clay down over time (a hypothesis, not a benefit). | Pot D with salty water: compare litres lost per day in week 2 with week 1. | Pot D loses water as fast in week 2 as in week 1. |
| 5 | Growers can use the app to see what needs attention without help. | Testers use the app on video, with no help from us. | Testers cannot find which pot to refill. Two testers so far: see [User testing](#user-testing). |

Published support for claim 1: studies outside the UAE report 60–70% savings compared with conventional watering (University of Arizona, 2021; Vasudevan et al., 2011).

## How Yahla is different

| What exists | What it does | What it leaves out |
|---|---|---|
| Drip irrigation | Very efficient on farms and orchards | Needs pipes, water pressure, filters and planning: too much for a few young trees or a school garden |
| Imported "olla" clay pots | The same idea as a yahla | About AED 200 each, no local maker, and no help knowing when to refill |
| Pump-timing advisors for palm farms | Tell farmers how long to run the pump | Need a pump and a well; built for mature palms, not hand-watered young plants |
| Hand or hose watering | Simple | Daily work, and much of the water evaporates or drains past the roots |

**Yahla joins four things no one else joins:** a traditional Emirati clay pot that local potters can make, free palm-frond mulch, a refill plan that follows the Liwa weather, and honest records that show what was measured and what was only estimated.

## Deployment and maintenance

| | |
|---|---|
| **Who runs it** | The grower, school garden club or community garden volunteer who already waters by hand. |
| **Setting up** | Dig a hole 30–50 cm from the young plant, bury the pot with its neck above the soil, add chopped dry fronds around it. No power, pipes or sensors. |
| **Upkeep** | Refill every few days (the app says when), check monthly for cracks and salt crust, and replace a pot after about 3 years (our assumption). |
| **Supply** | Pots from local potters; the app's ordering and potter screens show how this could work (demo, no real orders). |
| **Running the app** | A static website on GitHub Pages and the AI helper on Cloudflare's free tier: AED 0 a month. It also works with a labelled rule-based helper when the AI cannot connect. |
| **Main risks** | Salty water may clog the clay; pots can crack; summer heat means more refills; Yahla is not yet tested in Liwa's soil. |

## Scalability

- **More users cost nothing:** the app runs in each person's browser, so a new garden needs only pots and a phone.
- **Easy to copy:** the same pot, mulch and refill plan work for any young planting on sandy soil: schools, nurseries, community gardens and roadside greening across the UAE and other dry regions.
- **Path to growth:** one school or community garden pilot in Al Dhafra → five gardens → local potters supplying pots → nurseries and municipality planting of young trees.
- **Limits:** not for mature palms or large farms; needs a supply of unglazed pots; results must be checked in each type of soil.

## Run it yourself

- **Online:** https://zaynnotfound.github.io/yahla/ (no sign-up). Demo mode starts on; turn it off to see only your own records.
- **On your computer:** download this repository, run `python3 -m http.server 8000` in its folder and open http://localhost:8000.
- **Potter demo sign-in:** `alain.clay` / `clay` or `heritage.pots` / `clay` (sample accounts).
- **Built with:** plain HTML, CSS and JavaScript (`index.html`, `app.js`, `i18n.js`, `style.css`), Open-Meteo for the Liwa forecast, Cloudflare Workers AI for Ask Yahla, and Stripe test-mode checkout for pot orders (through the same Cloudflare Worker as our Liwa Box project; test keys only, live keys are refused).

## What it costs

| Item | Cost |
|---|---|
| One unglazed clay pot per tree | About AED 20–75, paid once (UAE garden store prices; an imported ready-made olla is about AED 200) |
| Mulch | AED 0: chopped palm fronds are farm waste |
| Power, pumps, sensors | None needed |

"Plan my farm" uses the pot price you enter to show the total cost, the cost per tree, and litres saved per dirham over a 3-year pot life (a projection).

## Possible pottery partners (not yet contacted)

These are possible future opportunities only. We have not contacted them and they are not partners.

- **Al Qattara Arts Centre, Al Ain:** an arts centre in a restored fort with a fully equipped pottery studio and classes.
- **Abu Dhabi Pottery, Al Khalidiyah:** a working pottery studio open since 1994.

## Who in Al Dhafra could benefit (to be validated)

| Who | What they gain |
|---|---|
| **Farms and families** | Less water and pumping, fewer young plants lost, and less daily watering work. |
| **Local potters** | A possible new market for traditional clay pots (not yet tested). |
| **Young people** | Possible work making mulch, installing pots and running refill rounds (not yet tested). |

## Sources

- University of Arizona Cooperative Extension, *Irrigating with Ollas* (AZ1911), 2021, Arizona, USA: 60–70% water saving vs conventional watering; equal to or slightly better than drip; salts may clog the clay.
- Vasudevan et al., *J. Scientific & Industrial Research* 70: 653–655, Aug 2011, India: buried clay pots tried with saline water; up to 70% saving vs buckets and sprinklers.
- Woldu (2015), review citing Bainbridge (1986), Ethiopia and global drylands: firing affects how fast water passes through clay.
- Environment Agency – Abu Dhabi, groundwater statement, Feb 2021: withdrawals about 20 times natural recharge.
- Gulf News (quoting EAD), 2021, Abu Dhabi: groundwater supplies 91% of water for agriculture and forestry.
- UNEP/GRID-Geneva, *Environmental Hotspots: Liwa*, n.d.: falling groundwater levels, rising salinity, some wells discontinued.
- Al Muaini et al., *Acta Horticulturae* 1178, ISHS, 2017, UAE: date palms use about a third of groundwater for major crops.
- ICBA, *Land Reclamation* project brief, n.d., Abu Dhabi: about 8,000 of 24,394 farms abandoned or nearly abandoned.
- *Soils of Abu Dhabi Emirate* (secondary copy), n.d.: sandy soils have low water-holding capacity.
- Open-Meteo (Liwa forecast); clay pot prices from UAE shops.

All farms, pots, potters and results in Demo mode are simulated.

## How we used AI

We used **Claude** to generate the code, design the app and troubleshoot problems. The Yahla AI page uses Cloudflare Workers AI (Llama models). **Images:** the photo-style pictures in the app are AI-generated illustrations made with Figma AI, and are labelled as such. They are not photos of our trial.
