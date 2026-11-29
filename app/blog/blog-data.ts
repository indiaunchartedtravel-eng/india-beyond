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
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=85",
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
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=85",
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
    image: "https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=1200&q=85",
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
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=85",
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
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=85",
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
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85",
    keywords: ["best time to visit India", "India weather by region", "India travel seasons"],
    intro: "The best time to visit India depends on where you are going and what you want to do. Desert cities, tropical coasts, Himalayan regions and wildlife parks follow different seasonal patterns, so plan around your actual route rather than one national calendar.",
    sections: [
      { heading: "Rajasthan and North India", paragraphs: ["Cooler months are often more comfortable for sightseeing in Rajasthan and the northern plains. Summer heat can be intense, particularly for midday outdoor visits. Check local forecasts and plan early starts during warmer periods."] },
      { heading: "Goa and the west coast", paragraphs: ["Goa's coastal seasons shape the kind of holiday you can enjoy. The drier months are popular for beach time and outdoor activities, while monsoon months bring a greener landscape and different sea conditions. Check beach access, water activities and property operations for your exact dates."] },
      { heading: "Kerala and the south", paragraphs: ["Kerala is tropical, with rainfall patterns that vary through the year. Monsoon periods can affect road journeys, outdoor plans and sea conditions, but they also shape the region's lush scenery. Ask accommodation and activity providers what is operating during your dates."] },
      { heading: "Himalayan regions", paragraphs: ["Mountain travel is highly seasonal. Snow, road closures, altitude and local permits can affect access. Some routes are suitable only during a limited window, so check current regional advice and build flexibility into the itinerary."] },
      { heading: "Wildlife and special activities", paragraphs: ["National parks may have seasonal opening periods, zone rules and permit limits. Safari availability is not guaranteed, and wildlife sightings can never be promised. Book through authorised operators and confirm current park rules before travel."] }
    ]
  }
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
