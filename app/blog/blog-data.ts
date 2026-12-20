export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  readTime: string;
  published: string;
  image: string;
  keywords: string[];
  intro: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "plan-india-holiday-first-time",
    title: "Planning Your First India Holiday: A Practical Guide",
    category: "TRIP PLANNING",
    excerpt: "How to choose destinations, set a comfortable pace, plan transport and build an India itinerary that feels right for you.",
    readTime: "8 min read",
    published: "2026-11-29",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/View%20of%20Taj%20Mahal%2C%20Agra.jpg?width=1400?auto=format&fit=crop&w=1200&q=85",
    keywords: ["plan India holiday", "India travel itinerary", "first time India travel"],
    intro: "India rewards thoughtful planning. Distances are larger than they can look on a map, each region has its own rhythm, and the best trip is rarely the one that tries to see everything. Start with the experiences that matter most, then build a route around them.",
    sections: [
      { heading: "Start with the kind of journey you want", paragraphs: ["Think about what you want to remember: historic cities, wildlife, mountain scenery, beaches, food, yoga or time to rest. Choose two or three priorities rather than collecting destinations simply because they are famous.", "For a first visit, the Golden Triangle is a familiar introduction to Delhi, Agra and Jaipur. Rajasthan offers forts, desert landscapes and heritage towns. Kerala is known for backwaters and hill country, while Goa suits travellers looking for beaches, food and a slower coastal stay."] },
      { heading: "Allow enough time between destinations", paragraphs: ["India travel days can take longer than expected. Road conditions, traffic, train schedules and the distance between sights all affect the pace. A useful plan leaves room for relaxed mornings and unexpected discoveries instead of changing hotels every night."], bullets: ["Choose fewer places and spend longer in each.", "Check realistic road and rail journey times before confirming hotels.", "Keep arrival and departure days light.", "Add a rest day after a long transfer where possible."] },
      { heading: "Choose the right season for each region", paragraphs: ["There is no single best month for every part of India. Weather varies between the Himalayas, deserts, coasts and tropical south. Check local seasonal conditions for your exact route and travel dates, especially for monsoon travel, mountain roads and wildlife areas."] },
      { heading: "Plan transport and stays around your priorities", paragraphs: ["A private vehicle can make a multi-stop route more flexible, while trains can be a rewarding way to connect selected cities. Flights may help cover longer distances. Compare the total travel time, comfort, luggage needs and transfer arrangements before deciding.", "Confirm room categories, meal plans, check-in times, cancellation terms and what is included in writing. A package headline is not a substitute for a detailed itinerary and confirmed services."] },
      { heading: "Make your itinerary personal", paragraphs: ["The strongest India itineraries leave room for the things that interest you: a local food walk, a craft workshop, a guided heritage visit, a yoga class or a quiet afternoon by the water. Share your dates, group size, preferred pace and approximate budget when requesting a tailored plan."] }
    ]
  },
  {
    slug: "rajasthan-seven-day-route",
    title: "Rajasthan in 7 Days: Jaipur, Jodhpur and Jaisalmer",
    category: "RAJASTHAN",
    excerpt: "A balanced one-week Rajasthan route with royal architecture, blue-city lanes and a night in the Thar Desert.",
    readTime: "7 min read",
    published: "2026-11-29",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hawa%20Mahal%2C%20Jaipur%2C%20Rajasthan.JPG?width=1400?auto=format&fit=crop&w=1200&q=85",
    keywords: ["Rajasthan tour 7 days", "Jaipur Jodhpur Jaisalmer itinerary", "Rajasthan holiday"],
    intro: "Seven days is enough for a memorable introduction to Rajasthan if you keep the route focused. Jaipur, Jodhpur and Jaisalmer offer a rewarding mix of forts, old-city neighbourhoods, desert scenery and regional food.",
    sections: [
      { heading: "Days 1–2: Discover Jaipur", paragraphs: ["Begin in the Pink City. Allow time for the historic centre, City Palace area, Hawa Mahal viewpoints and Amber Fort. A guided walk can help connect the architecture with the stories of the former royal capital."] },
      { heading: "Days 3–4: Travel to Jodhpur", paragraphs: ["Continue west to Jodhpur, known for Mehrangarh Fort and the blue-painted lanes around the old city. Explore at an unhurried pace, visit local markets and leave time to enjoy the views from the fort area."] },
      { heading: "Days 5–6: Experience Jaisalmer and the desert", paragraphs: ["Jaisalmer brings golden sandstone architecture and the landscapes of the Thar Desert. Explore the fort and havelis, then consider a carefully arranged sunset visit to the dunes. Camel rides, jeep excursions and overnight desert stays should be chosen with clear information about duration, seating, facilities and return transfers."] },
      { heading: "Day 7: Departure planning", paragraphs: ["Keep the final day flexible around your onward train or flight. Jaisalmer is a long way from Jaipur and Jodhpur, so check departure connections before fixing the route. For a slower holiday, add Udaipur or an extra night in the desert rather than squeezing in another city."] },
      { heading: "Practical planning notes", paragraphs: ["Road times depend on traffic and stops. Confirm hotel categories, vehicle type, guide services, monument tickets and desert arrangements in the final quote. Seasonal temperatures can be high, so plan outdoor sightseeing for comfortable hours and carry water."] }
    ]
  },
  {
    slug: "goa-yoga-wellness-holiday",
    title: "Goa Yoga and Wellness Holidays: How to Choose Your Retreat",
    category: "GOA & WELLNESS",
    excerpt: "Understand the differences between yoga holidays, Ayurveda stays and beach escapes before choosing a Goa retreat.",
    readTime: "6 min read",
    published: "2026-11-29",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Yoga%20Teacher%20Training%20in%20India.jpg?width=1400?auto=format&fit=crop&w=1200&q=85",
    keywords: ["Goa yoga retreat", "wellness holiday Goa", "Ayurveda retreat Goa"],
    intro: "Goa can be more than a beach break. A well-chosen retreat can combine daily yoga, time outdoors, nourishing food and space to slow down. The right option depends on whether you want a practice-led holiday, a wellness programme or simply a restorative stay by the coast.",
    sections: [
      { heading: "Yoga holiday or yoga teacher training?", paragraphs: ["A yoga holiday is generally designed around guided classes and personal time. Teacher training is a structured course with a syllabus, attendance expectations and assessment. Check the programme description carefully so you book the experience you actually want."] },
      { heading: "What to check before booking", paragraphs: ["Ask how many classes are offered, which styles are taught, the teacher's experience, class size, equipment availability and whether sessions are suitable for beginners. Confirm whether meals, accommodation, airport transfers and excursions are included or priced separately."] },
      { heading: "Understanding Ayurveda programmes", paragraphs: ["Ayurveda stays vary widely. Some focus on relaxation and general wellness, while others offer practitioner-led programmes. Ask who provides consultations, which therapies are included, how suitability is assessed and what the daily schedule looks like. Treatment decisions should be made by qualified practitioners; outcomes are not guaranteed."] },
      { heading: "Choose the right location and pace", paragraphs: ["North Goa has several different coastal neighbourhoods, each with its own atmosphere. Consider how close you want to be to the beach, restaurants and transport. A quieter location may suit a retreat, while a more active base may suit travellers who want to explore each day."] },
      { heading: "Build in free time", paragraphs: ["A retreat should not feel like a checklist. Leave room for beach walks, reading, local food and rest. Before paying, request the complete schedule, room details, cancellation terms and a written list of inclusions."] }
    ]
  },
  {
    slug: "kerala-backwaters-hills-itinerary",
    title: "Kerala Travel Guide: Backwaters, Tea Hills and Coastal Culture",
    category: "KERALA",
    excerpt: "Plan a Kerala holiday that balances Kochi heritage, Munnar landscapes and the backwaters without rushing.",
    readTime: "7 min read",
    published: "2026-11-29",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kerala%20backwaters%20houseboat.jpg?width=1400?auto=format&fit=crop&w=1200&q=85",
    keywords: ["Kerala travel guide", "Kerala holiday itinerary", "Kerala backwaters Munnar"],
    intro: "Kerala brings together historic port towns, green hill country, waterways and a distinctive food culture. A first trip can combine Kochi, Munnar and the backwaters, with the exact route shaped around arrival and departure points.",
    sections: [
      { heading: "Begin with Kochi", paragraphs: ["Fort Kochi is a useful introduction to Kerala's layered history, waterfront setting, cafés and heritage streets. Allow time for a walking visit rather than treating the city only as a transfer stop."] },
      { heading: "Make time for the hills", paragraphs: ["Munnar is known for tea-growing landscapes and cooler highland scenery. The drive from the coast takes time, so avoid scheduling too many activities on the arrival day. Weather and road conditions can affect viewpoints and outdoor plans."] },
      { heading: "Experience the backwaters thoughtfully", paragraphs: ["The backwater region offers different ways to spend time on the water, from short cruises to overnight stays. Compare boat type, route, privacy, meals, safety arrangements and departure point before booking."] },
      { heading: "Food, culture and local experiences", paragraphs: ["Kerala's regional food varies by community and location. Ask about local meals, markets, craft experiences and heritage visits that fit your interests. If you have dietary requirements, communicate them before arrival."] },
      { heading: "How many days do you need?", paragraphs: ["Around a week can work for a focused Kochi, Munnar and backwater route. Longer trips can add beaches, wildlife areas or a wellness stay. Keep transfer times realistic and confirm seasonal conditions for your travel dates."] }
    ]
  },
  {
    slug: "golden-triangle-india-first-trip",
    title: "The Golden Triangle of India: Delhi, Agra and Jaipur",
    category: "INDIA CLASSICS",
    excerpt: "What to see, how long to stay and how to connect India's best-known first-time visitor route.",
    readTime: "6 min read",
    published: "2026-11-29",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hawa%20Mahal%2C%20Jaipur%2C%20Rajasthan.JPG?width=1400?auto=format&fit=crop&w=1200&q=85",
    keywords: ["Golden Triangle India tour", "Delhi Agra Jaipur itinerary", "India first trip"],
    intro: "The Golden Triangle links Delhi, Agra and Jaipur into one of India's best-known travel routes. It is a practical introduction to historic architecture, lively markets, food and the contrasts between three major North Indian cities.",
    sections: [
      { heading: "Delhi: a city of many layers", paragraphs: ["Give Delhi enough time to experience both its historic landmarks and contemporary neighbourhoods. A guided introduction can make the distances, monuments and history easier to understand."] },
      { heading: "Agra: plan around the Taj Mahal", paragraphs: ["The Taj Mahal is the central reason many travellers visit Agra. Check current opening arrangements and closure days close to your travel date, and plan the visit around light, crowds and your onward transfer."] },
      { heading: "Jaipur: forts, palaces and markets", paragraphs: ["Jaipur adds a strong architectural and craft dimension to the route. Amber Fort, the City Palace area and the old markets can fill more than one day when explored at a comfortable pace."] },
      { heading: "How long should you allow?", paragraphs: ["Six days can provide a focused overview, while seven or eight days allow more breathing room. The right duration depends on flight arrival times, interests and whether you want additional experiences or slower mornings."] },
      { heading: "Make the route your own", paragraphs: ["You can add a food walk, a craft visit, a rural experience or extra time in Delhi or Jaipur. Confirm transport, guides, monument tickets, hotel categories and all inclusions in a written itinerary before booking."] }
    ]
  },
  {
    slug: "best-time-to-visit-india-by-region",
    title: "Best Time to Visit India: A Region-by-Region Guide",
    category: "SEASONAL PLANNING",
    excerpt: "India's climate changes dramatically by region. Use this guide to think about seasons before choosing your route.",
    readTime: "7 min read",
    published: "2026-11-29",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pangong%20lake%2C%20Ladakh.jpg?width=1400?auto=format&fit=crop&w=1200&q=85",
    keywords: ["best time to visit India", "India weather by region", "India travel seasons"],
    intro: "The best time to visit India depends on where you are going and what you want to do. Desert cities, tropical coasts, Himalayan regions and wildlife parks follow different seasonal patterns, so plan around your actual route rather than one national calendar.",
    sections: [
      { heading: "Rajasthan and North India", paragraphs: ["Cooler months are often more comfortable for sightseeing in Rajasthan and the northern plains. Summer heat can be intense, particularly for midday outdoor visits. Check local forecasts and plan early starts during warmer periods."] },
      { heading: "Goa and the west coast", paragraphs: ["Goa's coastal seasons shape the kind of holiday you can enjoy. The drier months are popular for beach time and outdoor activities, while monsoon months bring a greener landscape and different sea conditions. Check beach access, water activities and property operations for your exact dates."] },
      { heading: "Kerala and the south", paragraphs: ["Kerala is tropical, with rainfall patterns that vary through the year. Monsoon periods can affect road journeys, outdoor plans and sea conditions, but they also shape the region's lush scenery. Ask accommodation and activity providers what is operating during your dates."] },
      { heading: "Himalayan regions", paragraphs: ["Mountain travel is highly seasonal. Snow, road closures, altitude and local permits can affect access. Some routes are suitable only during a limited window, so check current regional advice and build flexibility into the itinerary."] },
      { heading: "Wildlife and special activities", paragraphs: ["National parks may have seasonal opening periods, zone rules and permit limits. Safari availability is not guaranteed, and wildlife sightings can never be promised. Book through authorised operators and confirm current park rules before travel."] }
    ]
  },
  {
    slug: "jaisalmer-desert-safari-guide",
    title: "Jaisalmer Desert Safari Guide: Dunes, Village Visits and Overnight Stays",
    category: "RAJASTHAN & JAISALMER",
    excerpt: "Compare a sunset dune visit, camel ride, jeep excursion and overnight desert stay, with practical questions to ask before booking.",
    readTime: "8 min read",
    published: "2026-11-29",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Jaisalmer%20Sam%20Sand%20Dunes.jpg?width=1400?auto=format&fit=crop&w=1200&q=85",
    keywords: ["Jaisalmer desert safari", "Sam dunes Jaisalmer", "Jaisalmer overnight desert camp"],
    intro: "A desert experience is often the highlight of a Jaisalmer visit, but the options are not all the same. Some travellers want a short sunset outing, while others prefer a camel ride, a jeep excursion or a night in the desert. Decide what kind of experience you want before comparing prices.",
    sections: [
      { heading: "Choose the right kind of desert experience", paragraphs: ["A sunset visit is a good fit if you want to see the dunes and return to the city the same evening. A camel ride adds a slower, traditional way to experience the landscape. A jeep excursion covers ground more quickly and may suit guests who prefer not to ride a camel. Overnight options vary from organised camps to simpler stays or sleeping outdoors; check the exact arrangement rather than relying on the word camp."] },
      { heading: "Ask what the price actually includes", paragraphs: ["Request a written breakdown covering transport from your hotel, vehicle type, activity duration, meals, drinking water, cultural performances if any, bedding, toilets and return timing. Confirm whether the price is per person or per vehicle, and whether taxes or any local fees are additional."] , bullets: ["Exact pickup and drop-off point", "Camel or jeep duration and whether it is shared or private", "Dinner, breakfast and drinking water", "Sleeping arrangements and toilet facilities", "Return transport and the expected arrival time"] },
      { heading: "Plan for comfort and safety", paragraphs: ["Desert conditions can be hot in the day and cool after sunset, especially in winter. Carry water, sun protection and a light warm layer. Tell the organiser in advance if anyone in your group is elderly, has mobility limitations or would prefer not to ride a camel. Ask about a vehicle alternative and suitable seating before confirming."] },
      { heading: "Make room for the rest of Jaisalmer", paragraphs: ["The fort, havelis and old-city lanes deserve time too. A practical plan often includes the city sights before the desert outing, with enough time to return, freshen up and depart without rushing. If you have an early train or flight the next day, confirm the return time carefully."] },
      { heading: "Confirm the details before paying", paragraphs: ["Ask for the final itinerary, inclusions, exclusions, cancellation terms and contact details of the operator. Desert routes, weather and operating arrangements can change. A clear written confirmation helps everyone understand what has been booked."] }
    ]
  },
  {
    slug: "jodhpur-travel-guide-blue-city",
    title: "Jodhpur Travel Guide: Mehrangarh Fort, Blue Lanes and Local Experiences",
    category: "RAJASTHAN",
    excerpt: "How to plan a rewarding Jodhpur visit, from the fort and old city to markets, food and day trips.",
    readTime: "7 min read",
    published: "2026-11-29",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mehrangarh%20Fort%20-%20Jodhpur.jpg?width=1400?auto=format&fit=crop&w=1200&q=85",
    keywords: ["Jodhpur travel guide", "Jodhpur sightseeing", "things to do in Jodhpur"],
    intro: "Jodhpur is best enjoyed at a pace that leaves room for its scale and detail. Mehrangarh Fort dominates the skyline, while the old city is a network of lanes, markets, homes and small places to eat. One full day can cover the main sights, but an overnight stay gives you more time to explore.",
    sections: [
      { heading: "Start with Mehrangarh Fort", paragraphs: ["Allow a generous part of the day for the fort and its viewpoints. Check current opening hours, ticket arrangements and any audio-guide or guided-tour options before visiting. The approach involves slopes and steps, so consider mobility and heat when planning the visit."] },
      { heading: "Explore the old city slowly", paragraphs: ["The blue-painted neighbourhoods are lived-in residential areas, not an open-air attraction. Walk respectfully, avoid entering private courtyards without permission and ask before photographing residents. A local guide can help explain the neighbourhood's history and everyday life."] },
      { heading: "Make time for markets and food", paragraphs: ["Jodhpur's markets are a good place to browse textiles, spices, handicrafts and local snacks. If food is part of your trip, ask about a guided tasting or cooking experience and share dietary requirements in advance. Confirm whether tastings, guide fees and transport are included."] },
      { heading: "How long should you stay?", paragraphs: ["One night works for a quick introduction, while two nights allow a more relaxed visit and an optional excursion outside the city. Jodhpur also fits naturally into a Jaipur–Jodhpur–Jaisalmer route, but driving distances should be checked against your preferred pace."] },
      { heading: "Practical planning", paragraphs: ["Wear comfortable footwear, carry water and plan outdoor sightseeing around the heat. Confirm hotel location, vehicle access and any walking requirements. If you are travelling with older family members or children, mention this when arranging guides and transport."] }
    ]
  },
  {
    slug: "jaipur-two-day-itinerary",
    title: "Jaipur in 2 Days: A Practical Pink City Itinerary",
    category: "RAJASTHAN",
    excerpt: "A balanced two-day plan for Jaipur that combines Amber Fort, the old city, markets and time for local food.",
    readTime: "7 min read",
    published: "2026-11-29",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mehrangarh%20Fort%20-%20Jodhpur.jpg?width=1400?auto=format&fit=crop&w=1200&q=85",
    keywords: ["Jaipur 2 day itinerary", "Jaipur travel guide", "Pink City sightseeing"],
    intro: "Two days in Jaipur can cover several of the city's best-known sights without turning the visit into a race. Group nearby places together, allow time for traffic and decide in advance whether you want a guided heritage visit, shopping time or a slower food-focused experience.",
    sections: [
      { heading: "Day 1: Amber Fort and the northern sights", paragraphs: ["Begin with Amber Fort and allow time to explore its courtyards, architecture and views. Check current ticketing and access information. Depending on your pace, add a nearby viewpoint or another attraction, but avoid packing too many stops into the afternoon."] },
      { heading: "Day 1 evening: Return to the city", paragraphs: ["Spend the evening around the old city or choose a restaurant serving regional Rajasthani food. If you want to shop, ask your guide or hotel to recommend established markets and agree on transport and return arrangements."] },
      { heading: "Day 2: Explore the Pink City", paragraphs: ["Set aside time for the City Palace area, Hawa Mahal viewpoints, Jantar Mantar and the historic market streets. Opening times and ticket rules can change, so verify them close to your visit. A walking guide can help explain the city's planning and architecture."] },
      { heading: "Adjust the route to your interests", paragraphs: ["Families may prefer fewer monuments and more breaks. Photography enthusiasts may want early starts and time around the old city. Travellers interested in crafts can ask about a workshop or artisan visit, with the host and activity confirmed before the trip."] },
      { heading: "Where Jaipur fits into a longer trip", paragraphs: ["Jaipur is often paired with Delhi and Agra for a first visit to North India, or with Jodhpur and Jaisalmer for a Rajasthan route. Choose the next stop based on available days and realistic transfer times rather than distance on a map alone."] }
    ]
  },
  {
    slug: "goa-north-south-where-to-stay",
    title: "North Goa or South Goa: Where Should You Stay?",
    category: "GOA",
    excerpt: "Compare the pace, beaches, food and travel logistics of North and South Goa before choosing your base.",
    readTime: "6 min read",
    published: "2026-11-29",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Goa%20beaches.jpg?width=1400?auto=format&fit=crop&w=1200&q=85",
    keywords: ["North Goa or South Goa", "where to stay in Goa", "Goa beach holiday"],
    intro: "Choosing where to stay in Goa shapes the feel of your holiday. North Goa has a mix of lively areas, quieter villages and well-known beaches. South Goa is often chosen by travellers looking for longer stretches of beach and a slower pace. Neither is automatically better; the right base depends on what you want to do.",
    sections: [
      { heading: "North Goa: variety and easy day-to-day options", paragraphs: ["North Goa offers different atmospheres within a relatively compact region. Some areas are known for nightlife and markets, while others have a quieter village feel. Consider how close you want to be to restaurants, cafés, beach access and transport."] },
      { heading: "South Goa: a slower coastal rhythm", paragraphs: ["Many South Goa stays appeal to travellers who want more time on the beach and fewer planned activities. Distances between beaches and towns can still be significant, so check how you will get around and whether your accommodation is close to the places you want to visit."] },
      { heading: "Think about the kind of holiday you want", paragraphs: ["For nightlife and a busy social scene, choose an area with the venues you plan to visit. For yoga or wellness, check the actual class schedule, teacher, group size and whether sessions are included. For a family holiday, prioritise safe access, room layout, meal options and transfer time."] },
      { heading: "Getting around Goa", paragraphs: ["Airport transfer time depends on which airport you use, your destination and traffic. Goa has two airports, and the correct one matters when arranging a pickup. Confirm the airport code, flight arrival time, vehicle size, luggage capacity and final fare in writing."] },
      { heading: "Check the season and beach conditions", paragraphs: ["The main dry-season holiday period is different from the monsoon months. Sea conditions, swimming access, water sports and some businesses can vary by season. Follow local beach safety flags and confirm that activities are operating on your dates."] }
    ]
  },
  {
    slug: "india-private-driver-or-train",
    title: "Private Driver or Train in India? Choosing the Right Transport",
    category: "TRIP PLANNING",
    excerpt: "Understand when a private car, train or domestic flight makes sense for your India itinerary.",
    readTime: "7 min read",
    published: "2026-11-29",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/A%20tiger%20at%20Ranthambore%20National%20Park.jpg?width=1400?auto=format&fit=crop&w=1200&q=85",
    keywords: ["India private driver vs train", "India transport planning", "hire car in India"],
    intro: "Transport can shape the whole experience of an India holiday. A private vehicle offers flexibility between stops, trains connect many major cities and domestic flights can save time over long distances. The best choice depends on the route, luggage, group size, budget and how much flexibility you want.",
    sections: [
      { heading: "When a private vehicle is useful", paragraphs: ["A private car can work well for multi-stop routes, smaller towns and journeys where you want to pause along the way. Confirm the vehicle model or category, seating capacity, luggage space, driver allowance, tolls, parking, state taxes and daily kilometre or hour limits."] },
      { heading: "When to choose the train", paragraphs: ["Trains can be a comfortable and memorable way to connect major destinations, especially when the route and schedule suit your plans. Check station locations, class, luggage needs, departure time and how you will reach your hotel at each end. Book through authorised channels and review the ticket conditions."] },
      { heading: "When a domestic flight saves time", paragraphs: ["For long distances, flying may reduce travel time, but airport transfers, check-in and baggage rules need to be included in the calculation. Compare the total door-to-door time rather than flight duration alone."] },
      { heading: "Build transfer days into your itinerary", paragraphs: ["Avoid scheduling several major sightseeing activities immediately after a long journey. Leave a buffer for traffic, delays and check-in. If a train or flight is essential to the rest of the route, consider arriving the previous day where practical."] },
      { heading: "Get the quote in writing", paragraphs: ["A clear transport quote should state the service dates, route, vehicle category, included kilometres or hours, driver expenses, taxes, tolls and any exclusions. Confirm whether sightseeing stops are allowed and how additional time or distance is charged."] }
    ]
  },
  {
    slug: "best-time-to-visit-rajasthan",
    title: "Best Time to Visit Rajasthan: Weather, Festivals and Travel Pace",
    category: "RAJASTHAN",
    excerpt: "A season-by-season overview to help plan Jaipur, Jodhpur, Udaipur and Jaisalmer.",
    readTime: "6 min read",
    published: "2026-11-29",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hawa%20Mahal%2C%20Jaipur%2C%20Rajasthan.JPG?width=1400?auto=format&fit=crop&w=1200&q=85",
    keywords: ["best time to visit Rajasthan", "Rajasthan weather by month", "Rajasthan holiday season"],
    intro: "Rajasthan has hot summers, a variable monsoon and a popular cooler season for sightseeing. The best time for your trip depends on the cities you plan to visit, your tolerance for heat, festival dates and whether desert activities are a priority.",
    sections: [
      { heading: "October to March: popular for sightseeing", paragraphs: ["Cooler months are generally comfortable for exploring forts, markets and old cities. This is also a busy travel period, so accommodation and popular experiences should be checked early. Nights in desert areas can feel cold, especially in winter."] },
      { heading: "April to June: plan around the heat", paragraphs: ["Temperatures can be very high across much of Rajasthan. If travelling during this period, plan outdoor sightseeing for early or later hours, choose accommodation with suitable cooling and keep the daily schedule flexible. Check conditions for children and older travellers carefully."] },
      { heading: "July to September: monsoon variation", paragraphs: ["Rainfall varies across the state. Some landscapes become greener and the pace may be quieter, but showers can affect road journeys and outdoor plans. Confirm local conditions and whether desert camps or specific activities are operating."] },
      { heading: "Festivals and local events", paragraphs: ["Festival dates can change each year and can affect hotel demand, traffic and availability. If a particular event is central to your trip, confirm its official dates and venue before booking travel."] },
      { heading: "Choose a route that suits the season", paragraphs: ["A summer itinerary may need shorter sightseeing days and more rest, while a winter trip can include longer outdoor visits. Keep transfer times realistic and confirm the final route, accommodation and activity schedule in writing."] }
    ]
  },
  {
    slug: "planning-india-trip-with-parents",
    title: "Planning an India Trip with Parents: Comfort, Pace and Practical Details",
    category: "TRIP PLANNING",
    excerpt: "A practical checklist for multi-generational travel, including hotel access, transport, rest days and sightseeing pace.",
    readTime: "7 min read",
    published: "2026-11-29",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pushkar%2C%20India%2C%20Pushkar%20Lake%20Ghats.jpg?width=1400?auto=format&fit=crop&w=1200&q=85",
    keywords: ["India trip with parents", "senior friendly India tour", "India family travel planning"],
    intro: "Travelling with parents can be a wonderful way to share a destination, but the itinerary should be designed around the people taking the trip. Comfortable transfers, manageable walking distances, suitable rooms and enough rest often matter more than fitting in every famous sight.",
    sections: [
      { heading: "Choose fewer stops and a comfortable pace", paragraphs: ["Avoid changing hotels every night if possible. Allow extra time for check-in, meals and rest after long journeys. A route with fewer destinations can create a more enjoyable trip than a packed itinerary."] },
      { heading: "Discuss mobility and access in advance", paragraphs: ["Ask hotels about lifts, stairs, bathroom layout, walking distances and vehicle drop-off points. Monument visits may involve uneven paths, steps or slopes. Share mobility requirements before booking so arrangements can be checked rather than assumed."] },
      { heading: "Choose transport for the whole group", paragraphs: ["Check the number of seats, ease of getting in and out, air-conditioning and luggage capacity. For private journeys, confirm driver details, daily timings, route and what happens if a journey takes longer than expected."] },
      { heading: "Plan meals, medication and rest", paragraphs: ["Carry regular medication in original packaging and keep important personal items accessible during transfers. Discuss dietary requirements with accommodation providers in advance. Plan meal and rest breaks rather than leaving them to chance."] },
      { heading: "Confirm the details before payment", paragraphs: ["Request the exact room category, transport type, itinerary, walking expectations, inclusions, exclusions and cancellation terms in writing. If a service cannot be confirmed, ask for a suitable alternative before paying."] }
    ]
  },
  {
    slug: "choosing-ayurveda-retreat-goa",
    title: "How to Choose an Ayurveda Retreat in Goa: Questions to Ask Before Booking",
    category: "GOA & WELLNESS",
    excerpt: "A clear checklist for checking practitioner qualifications, programme suitability, treatment details and what your retreat price includes.",
    readTime: "7 min read",
    published: "2026-11-29",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ayurveda%20kerala%20healthcare.jpg?width=1400?auto=format&fit=crop&w=1200&q=85",
    keywords: ["Ayurveda retreat Goa", "Ayurveda centre Goa", "choose Panchakarma retreat"],
    intro: "Ayurveda retreats in Goa can differ considerably. Some are relaxation-focused stays, while others offer traditional services under the direction of a qualified practitioner. Before choosing a programme, understand who is responsible for care, how suitability is assessed and exactly what the quoted price covers.",
    sections: [
      { heading: "Understand who provides the services", paragraphs: ["Ask for the name and qualifications of the practitioner responsible for consultations and treatment decisions. Find out who will explain the programme, who supervises therapies and how you can raise a concern during your stay. Do not rely on broad wellness claims without clear information about the people providing the service."] },
      { heading: "Ask how suitability is assessed", paragraphs: ["Panchakarma and other treatment programmes are not appropriate for everyone. A qualified practitioner should review relevant health information and decide whether a programme is suitable. Share concerns directly with the practitioner and seek independent medical advice when needed."] },
      { heading: "Request a clear daily schedule", paragraphs: ["Ask how many consultations, yoga sessions, therapies or other activities are included, how long they take and whether the schedule can change after assessment. Confirm which services are optional or charged separately."] },
      { heading: "Check accommodation and meals separately", paragraphs: ["Ask for the exact room category, meal plan, dietary arrangements and any restrictions. Confirm whether airport transfers, medicines, tests, personal treatments and additional consultations are included or excluded."] },
      { heading: "Avoid promises of guaranteed results", paragraphs: ["A responsible provider should explain the programme without promising a cure, guaranteed detox, weight loss or a particular medical outcome. Your written quotation should state the services, total price, dates, cancellation terms and what happens if the practitioner recommends a different plan."] }
    ]
  }

];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
