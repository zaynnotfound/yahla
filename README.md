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

## What the app does

| Section | What it does |
|---|---|
| **Dashboard** | A simple home page: "Today's watering" lists the trees that need water, with a one-tap "I filled it" button. "How Yahla works" explains the idea in 3 illustrated steps, and "For judges" sums up the problem, solution, evidence and a one-minute test. It also answers three questions at a glance: how much water is saved, which trees need attention, and the next action. Totals for trees, pots, farms, mulch and upcoming refill checks, plus a traditional-vs-Yahla comparison. |
| **My pots** | Register pots (unique pot ID, tree, capacity, installation and last refill), log refills and level checks, see each pot's profile and history. Status is green, amber or red, with the reason shown. |
| **Tree priority** | Ranks trees by time since refill, recorded level, tree type and age, tomorrow's heat and recent rain. Every rank lists its reasons. |
| **Refill plan** | Live Liwa weather (temperature, humidity, wind, rain chance, evaporation) from Open-Meteo, today's checks, a 5-day schedule, weather alerts, and a WhatsApp share of the list. |
| **Impact** | Traditional vs Yahla water by day, week or month, per farm and for the whole community, with weekly charts. Farmers add measured results. |
| **Trial Lab** | Our four-condition trial: A traditional, B clay pot, C clay pot + palm mulch, D salinity. Comparison charts, plain-language findings (only after 3+ observations each), "What we learned", CSV download. |
| **Plan my farm** | Enter a farm's details and get a plan card: pots, refill interval, mulch, water saving and next steps. Print or save as PDF, share on WhatsApp, or add the farm. |
| **Farm passport** | A printable, shareable impact report for each farm. |
| **Palm waste** | Calculates mulch from dry fronds, with every formula shown and editable. |
| **Alerts** | Refill checks, heat and rain warnings, trial reminders and the weekly report, with "Mark done" and notification preferences. |
| **Ask Yahla** | A chat panel that opens from the side of every page. Answers questions in Arabic or English using the farm's records (Cloudflare Workers AI). When it can't connect, a clearly labelled rule-based helper answers instead. |
| **Pot network, Yahla 1,000, Learn** | Artisan profiles (sample profiles are labelled), the 1,000-tree campaign with targets kept separate from actual figures, and "From our heritage to our future". |
| **Demo mode and 60-second demo** | A Demo mode switch loads clearly labelled sample data, kept separate from real records. The 60-second demo walks through the core journey with no sign-up. |
| **Tips** | Every page has a short tip in plain words. |
| **Accessibility** | One-tap English/Arabic with full right-to-left layout, larger text (A+), skip link, keyboard support, phone layout, and an offline simulation that explains what still works. |

## Honest numbers

Every figure is tagged **Measured** (recorded by a farmer with a meter or bucket), **Calculated** (refill log vs the farm's usual watering) or **Projected** (a calculated rate extended to a year). Pot levels without a manual check are labelled estimates. Yahla has no sensors, and the app never claims to have measured soil moisture or plant health.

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
