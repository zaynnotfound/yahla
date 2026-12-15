# Yahla · يحلة

**Every drop to the root.** Yahla brings back the Emirati clay water jar as a smart watering system for young palms and trees in Al Dhafra. An unglazed clay pot, made by local potters, is buried beside the plant and releases water slowly underground. Chopped palm-frond mulch cuts evaporation, and a forecast-based plan tells growers which pots to refill, and when.

**Tatweer Hackathon Edition 2 · Track 1: Environment ("Protecting Al Dhafra's water and nature")**
Team: Zayn and Arush (Year 7)

**Try it:** https://zaynnotfound.github.io/yahla/

## What we protect, what threatens it, and how Yahla helps

| | |
|---|---|
| **What we protect** | Al Dhafra's groundwater. Young palms, ghaf and sidr trees depend on water pumped from aquifers that refill very slowly. |
| **What threatens it** | Water lost before it reaches the roots. On sandy soil in summer heat, surface watering evaporates or drains past the roots, so farms pump far more than plants use. |
| **How Yahla reduces the harm** | A buried clay pot releases water slowly underground, palm-frond mulch cuts evaporation, and a forecast-based refill plan avoids wasted trips. |

## How the app is organised

Seven sections: **Home** (what Yahla is, in 3 steps), **How Yahla Works**, **My Farm** (Overview, Water Guardian, Pots, Plant check, Pots & orders), **Water Impact** (the four-pot trial compared over the same days, farm impact and a downloadable environmental report), **Trial Lab** (experiment design, daily records, CSV), **Community** (Al Dhafra map and Yahla 1,000 progress) and **Yahla AI**. Every figure is labelled **Verified**, **Estimated**, **Projected** or **Demonstration**. An **Impact & Readiness** page tracks milestones, user tests and evidence; only real records complete a milestone.

## How Yahla works as a service

Yahla is a working model with two kinds of users. Use the **"Use Yahla as: Farmer | Potter"** bar at the top to switch.

| Step | Who | What happens in the app |
|---|---|---|
| 1. Plan | Farmer | **Plan my farm** works out how many pots, the refill interval, mulch, water saving and cost. |
| 2. Order | Farmer | **Order clay pots**: choose a farm, a potter and pot sizes (Small 6 L, Medium 10 L, Large 14 L). Stock limits, a price summary, delivery and a demo card payment (no card details collected, no money charged). |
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


## Our plan vs this app (honest status)

| Plan item | In this app |
|---|---|
| Yahla clay pot + palm-frond mulch | Yes: ordering from potters, installing, mulch calculator |
| Smart cap sensor | **Sensor-ready, not built yet.** A level check can be recorded as "Smart cap sensor" or "By hand", and the app shows which. Without a reading, levels are labelled estimates. |
| AI refill forecast | A **rule-based forecast** (tree type and age, days since filling, live Liwa evaporation from Open-Meteo), plus Yahla AI answers using the farm's records |
| WhatsApp alerts in Arabic and English | **WhatsApp sharing**: the app opens a ready-made message. Automatic sending is not connected. |
| AI plant check | **Plant check** from the signs the farmer ticks + pot records, with an AI tip. The photo is saved but not analysed. |
| Success measure: litres saved | Yes: calculated, measured (farmer records) and projected, always labelled |
| Success measure: refill visits saved | Yes: "watering jobs saved" = daily waterings needed vs pot refills logged |
| Success measure: testers can use it without help | Milestone 3 videos |

## What it costs

| Item | Cost |
|---|---|
| One unglazed clay pot per tree | About AED 20–75, paid once (UAE garden store prices; an imported ready-made olla is about AED 200) |
| Mulch | AED 0: chopped palm fronds are farm waste |
| Power, pumps, sensors | None needed |

"Plan my farm" uses the pot price you enter to show the total cost, the cost per tree, and litres saved per dirham over a 3-year pot life (a projection).

## Possible pottery partners (not yet contacted)

- **Al Qattara Arts Centre, Al Ain:** an arts centre in a restored fort with a fully equipped pottery studio and classes.
- **Abu Dhabi Pottery, Al Khalidiyah:** a working pottery studio open since 1994.

## Who in Al Dhafra benefits

| Who | What they gain |
|---|---|
| **Farms and families** | Less water and pumping, fewer young plants lost, and less daily watering work. |
| **Local potters** | A steady new market for traditional clay pots. |
| **Young people** | Paid work making mulch, installing pots and running refill rounds. |

## Sources

University of Arizona Extension and EcoMENA (clay-pot watering savings of 60–97%); Gulf News (about 95% of Abu Dhabi's groundwater used by agriculture and forestry); ICBA (0.6 million tonnes of UAE date palm waste a year); The National and Abu Dhabi Culture (Emirati pottery); Open-Meteo (Liwa weather and evaporation forecast); Acacia Garden Center, ACE and Desertcart UAE (clay pot prices); Abu Dhabi Culture (Al Qattara Arts Centre). All farms, pots, artisans and results in Demo mode are sample data.

## How we used AI

We used **Claude** to generate the code, design the app and troubleshoot problems. The Yahla AI page uses Cloudflare Workers AI (Llama models).

## Milestone 3: User-test videos and screenshots

**Google Drive folder:** [PASTE GOOGLE DRIVE LINK HERE]

## Tester 1: summary and feedback

- **Who:** [ROLE, e.g. "a farm worker in Liwa" or "a parent who grows plants at home"]
- **What they tried:** [e.g. checked My pots, followed the refill plan, used the calculator]
- **What worked:** [WHAT WENT WELL]
- **What was confusing:** [WHERE THEY GOT STUCK]
- **In their words:** "[QUOTE]"

## Tester 2: summary and feedback

- **Who:** [ROLE]
- **What they tried:** [WHAT THEY DID]
- **What worked:** [WHAT WENT WELL]
- **What was confusing:** [WHERE THEY GOT STUCK]
- **In their words:** "[QUOTE]"

## Our home trial results

| Day | A Normal watering (L) | B Clay pot (L) | C Clay pot + mulch (L) | D Clay pot, salty water (L) |
|---|---|---|---|---|
| [ ] | [ ] | [ ] | [ ] | [ ] |

## Post-test improvements implemented

| What a tester told us | What we changed |
|---|---|
| [FEEDBACK] | [CHANGE] |
