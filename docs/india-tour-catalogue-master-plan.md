# India Uncharted — India Tours Catalogue Master Plan

**Working branch:** `india-wide-tour-catalogue-20261211`  
**Status:** Planning baseline — not approved for publication  
**Scope:** India Tours only. Wellness, Bike Tours and Taxi Services remain separate connected verticals.

## 1. Catalogue principles

- Position India Uncharted as a pan-India private-holiday and tailor-made travel brand.
- Keep Rajasthan as a core speciality, not the whole business.
- Launch with 40 distinct tour concepts, not 40 thin or duplicated pages.
- Treat every route as an enquiry-led proposal until suppliers, dates, services and prices are verified.
- Never publish invented rates, confirmed availability, hotel names, operator credentials or inclusions.
- Make multi-state custom itineraries a first-class enquiry option.
- Keep a single customer/enquiry record across all four business verticals.

## 2. Proposed 40-package launch portfolio

Durations are planning estimates. Route order, travel time, operating season, permits and supplier capability must be checked before a package is marked publish-ready.

| ID | Collection | Proposed package | Indicative duration | Priority |
|---|---|---|---:|---|
| IN-01 | Rajasthan | Royal Rajasthan Discovery | 9 days | P1 |
| IN-02 | Rajasthan | Jaipur, Jodhpur & Udaipur Heritage Trail | 8 days | P1 |
| IN-03 | Rajasthan | Jaisalmer Desert & Cultural Journey | 4 days | P1 |
| IN-04 | Rajasthan | Rajasthan Forts, Havelis & Village Life | 10 days | P2 |
| IN-05 | Rajasthan | Rajasthan Wildlife & Heritage Trail | 7 days | P2 |
| IN-06 | Rajasthan | Luxury Rajasthan Palace Journey | 8 days | P2 |
| IN-07 | North India | Classic Golden Triangle | 6 days | P1 |
| IN-08 | North India | Golden Triangle with Varanasi | 9 days | P1 |
| IN-09 | North India | Golden Triangle with Ranthambore | 8 days | P1 |
| IN-10 | North India | Delhi, Agra, Jaipur & Amritsar | 10 days | P2 |
| IN-11 | North India | Varanasi & Buddhist Heritage Circuit | 8 days | P2 |
| IN-12 | North India | Uttarakhand: Rishikesh, Haridwar & the Hills | 7 days | P2 |
| IN-13 | North India | Himachal: Shimla, Manali & Dharamshala | 9 days | P2 |
| IN-14 | South India | Kerala Backwaters, Hills & Heritage | 8 days | P1 |
| IN-15 | South India | Kerala Nature & Spice Trail | 9 days | P2 |
| IN-16 | South India | Tamil Nadu Temple & Culture Trail | 9 days | P2 |
| IN-17 | South India | Karnataka Heritage: Mysuru & Hampi | 8 days | P2 |
| IN-18 | South India | South India Grand Journey: Kerala & Tamil Nadu | 14 days | P2 |
| IN-19 | South India | Karnataka & Kerala: Heritage to Nature | 12 days | P3 |
| IN-20 | South India | Kerala Coastal Escape | 6 days | P2 |
| IN-21 | West India | Goa Coast & Culture | 5 days | P1 |
| IN-22 | West India | Goa, Mumbai & Maharashtra Heritage | 9 days | P2 |
| IN-23 | West India | Gujarat: Ahmedabad, Kutch & Heritage | 8 days | P2 |
| IN-24 | West India | Kutch Desert, Crafts & Wildlife | 6 days | P3 |
| IN-25 | Himalayas | Kashmir Valley Discovery | 7 days | P1 |
| IN-26 | Himalayas | Kashmir: Srinagar, Gulmarg & Pahalgam | 6 days | P1 |
| IN-27 | Himalayas | Ladakh High-Altitude Discovery | 9 days | P2 |
| IN-28 | Himalayas | Ladakh Monasteries & Mountain Landscapes | 10 days | P3 |
| IN-29 | Himalayas | Sikkim & Darjeeling Himalayan Journey | 10 days | P2 |
| IN-30 | Central/East | Madhya Pradesh Wildlife & Heritage | 8 days | P2 |
| IN-31 | Central/East | Khajuraho, Orchha & Gwalior Heritage | 7 days | P3 |
| IN-32 | Central/East | Odisha Temples & Coastal Culture | 7 days | P3 |
| IN-33 | Central/East | Kolkata, Darjeeling & Bengal Discovery | 10 days | P3 |
| IN-34 | North-East | Meghalaya: Shillong, Cherrapunji & Living Root Bridges | 7 days | P2 |
| IN-35 | North-East | Assam: Tea Country & Kaziranga | 7 days | P2 |
| IN-36 | North-East | Assam & Meghalaya Discovery | 10 days | P2 |
| IN-37 | North-East | Arunachal Pradesh: Tawang & Himalayan Culture | 9 days | P3 |
| IN-38 | Islands | Andaman Island Explorer | 6 days | P2 |
| IN-39 | Islands | Andaman Beaches & Marine Experiences | 7 days | P3 |
| IN-40 | Islands | Lakshadweep Island Escape | 6 days | P3 |

### Priority definitions

- **P1:** Strengthen first using existing content and likely operating familiarity.
- **P2:** Develop after route and supplier validation.
- **P3:** Specialist products; publish only after permits, seasonal operations and supplier capability are confirmed.

## 3. Existing repository audit — initial findings

Reviewed on the existing India Uncharted working branch:

- `lib/travel-data.ts` contains 32 destination records and 16 detailed tour records.
- `app/home-client.tsx` contains a separate homepage package array with 51 package concepts across multiple categories (11 labelled India Tours, 9 Yoga Retreats, 10 Ayurveda Retreats, 4 Surf & Beach, and other adventure, wildlife, spiritual, food, couple and luxury categories).
- The homepage package builder generates generic day descriptions and labels the entries as draft/verification-needed. The India Tours filter is now the default on the homepage so wellness programme concepts are not mixed into the initial tour browse view.
- The homepage package builder sets the generated package price to zero, so the display falls back to “Price on request”; the separate raw price values are not used by that builder.
- Only a subset of homepage concepts map to dedicated detailed itinerary pages.
- `app/tours/page.tsx` already has India-wide metadata and directory copy, but features Rajasthan as the lead tour.

### Audit risks to resolve

1. Two catalogue sources can drift apart: homepage package data and detailed tour data.
2. Some concepts may overlap or duplicate one another.
3. Generic generated itineraries must not be mistaken for verified tour programmes.
4. Draft concepts must not appear as bookable or confirmed products.
5. The homepage's raw price fields and displayed price behaviour need a deliberate, consistent pricing policy. The homepage regional showcase and navigation have been updated to represent India nationally and include Bike Tours.
6. Destination pages, package pages, sitemap and internal links must agree on canonical URLs.

## 4. Required package data standard

Every package record should eventually contain:

- Stable package ID and canonical slug
- Public title and collection/region
- Route with ordered overnight stops
- Duration in days and nights
- Target traveller and travel style
- Best travel season and seasonal caveats
- Day-by-day itinerary with realistic transit time
- Accommodation category and meal plan, only when confirmed
- Transport mode and supplier verification status
- Inclusions and exclusions
- Permit, park, activity and safety notes
- Supplier-cost verification date and owner
- Selling-price status: enquiry-only / verified / approved
- Cancellation and payment terms
- SEO title, meta description, image alt text and internal links
- Publication status: concept / research / supplier-check / content-ready / approved / published

## 5. Website experience requirements

### India Tours directory

- Pan-India introduction and custom multi-state journey CTA.
- Browse by region: Rajasthan; North India; South India; West India; Himalayas; Central & East India; North-East India; Islands.
- Browse by interest: heritage; wildlife; spiritual; beach; adventure; luxury; food and culture.
- Filters for duration, region and travel interest.
- Clear “suggested itinerary” and “price on request” wording where appropriate.
- No claim of instant availability unless a live booking integration is implemented.

### Package detail page

- Clear route and trip duration.
- Who the journey suits.
- Day-by-day itinerary.
- Realistic transfers and overnight stops.
- Confirmed inclusions/exclusions.
- Seasonal and permit notes.
- Related journeys and extension ideas.
- Enquiry CTA carrying package ID, slug and title into the CRM.
- Customise this trip option for multi-state requests.

### Custom India itinerary enquiry

Capture: travel dates/flexibility, number of adults and children, countries of residence where relevant, states/destinations of interest, duration, hotel category, approximate budget, travel interests, contact details and free-text preferences. Keep the enquiry in the existing central CRM; do not create a second customer database.

## 6. Commercial and operating rules

- No public price until supplier costs and margin are reviewed.
- Quote by travel date, party size, room configuration, hotel category and confirmed services.
- Keep international flights excluded unless specifically contracted and itemised.
- Identify safari, boat, rafting, surf, high-altitude and island activities as subject to operator, weather, permit and safety checks.
- Do not promise wildlife sightings, road access, snow, sea conditions or permit approval.
- Confirm local transport partners and guide availability before accepting payment.
- Keep a record of supplier source, verification date and quote validity.

## 7. Seasonality planning — indicative only

| Collection | Broad planning window | Important caveat |
|---|---|---|
| Rajasthan / Golden Triangle | October–March | Hot weather and local event dates affect comfort and rates |
| Kerala / Tamil Nadu | Region-dependent; often October–March for general touring | Monsoon and local seasonal conditions matter |
| Goa / West coast | November–March for the main dry-season beach period | Monsoon operations and sea conditions vary |
| Kashmir | Spring–autumn for many valley journeys; winter for selected snow trips | Weather and road access can change |
| Ladakh | Commonly summer road season | Acclimatisation, road openings and permits are critical |
| Himachal / Uttarakhand | Seasonal by altitude and activity | Landslides, snowfall and river conditions affect operations |
| North-East | Varies by state and route | Heavy rain, road conditions and permits need checking |
| Wildlife circuits | Park-specific seasons and closure calendars | Confirm official park rules and safari permits |
| Islands | Operator and permit dependent | Ferry schedules, marine conditions and entry requirements matter |

## 8. Delivery sequence

1. Reconcile existing homepage packages, detailed tours and destination data.
2. Map existing content to the 40-package master list; identify reuse, rewrite, merge and retire decisions.
3. Build one authoritative package dataset and avoid parallel manually maintained lists.
4. Complete P1 itinerary and supplier checks first.
5. Update the India Tours directory and package detail templates.
6. Connect package enquiries to the existing CRM with package attribution.
7. Review SEO, internal links, sitemap, mobile behaviour and form handling.
8. Obtain owner approval before production release.

## 9. Launch acceptance checklist

- [ ] Exactly 40 selected launch concepts with no accidental duplicates
- [ ] All 40 have a documented route and duration
- [ ] Every P1 package has a detailed itinerary reviewed for travel logic
- [ ] Supplier and permit status is recorded
- [ ] No invented public pricing or live availability
- [ ] Every published package has complete inclusions and exclusions
- [ ] Every package enquiry is attributed in the existing CRM
- [ ] Multi-state requests can be submitted through one enquiry
- [ ] Regional pages and package links are consistent
- [ ] Mobile, accessibility, metadata and sitemap checks pass
- [ ] Production deployment explicitly approved by owner

**Release status:** This document is a planning baseline. No package is marked supplier-verified or approved for publication by this plan alone.
