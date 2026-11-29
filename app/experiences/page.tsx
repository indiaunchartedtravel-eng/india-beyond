import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Heart, MapPin, Sparkles, Users, Utensils, Footprints, Clock3, TrainFront, Flower2, PawPrint, CalendarDays } from "lucide-react";

export const metadata: Metadata = {
  title: "Unique Experiences in India | Solo, Hidden India, Food & Short Breaks",
  description: "Explore experience-led India holidays: solo travel, hidden villages, weekend breaks, food trails, creative workshops and slower journeys. Request a tailored itinerary.",
  alternates: { canonical: "https://india-beyond.vercel.app/experiences" },
  openGraph: {
    title: "Experience India Beyond the Ordinary | India Beyond",
    description: "Find a different way to experience India through local culture, food, nature, short breaks and tailor-made journeys.",
    url: "https://india-beyond.vercel.app/experiences",
    type: "website",
  },
};

const collections = [
  { number: "01", title: "Solo travel in India", tag: "Travel independently, with support", description: "Explore India at your own pace with a private itinerary or enquire about a small-group journey. We can discuss route planning, transport, accommodation and practical arrangements for solo travellers.", ideas: ["Private Rajasthan journey", "Kerala slow-travel escape", "Himalayan village route"], icon: Users, image: "https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=1200&q=85", destination: "India", package: "Solo travel in India" },
  { number: "02", title: "Hidden India & village life", tag: "Go beyond the familiar route", description: "Discover craft traditions, rural landscapes, village food and lesser-visited regions. Experiences depend on local hosts, access and responsible operating arrangements.", ideas: ["Rural Rajasthan and artisan communities", "Kutch craft and desert villages", "Meghalaya village and nature journeys"], icon: Compass, image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=85", destination: "Rajasthan, Gujarat or Northeast India", package: "Hidden India and village experiences" },
  { number: "03", title: "Weekend escapes & short breaks", tag: "A change of scene, without a long holiday", description: "Make a shorter trip count. Ask us to shape a 2–4 day break around your starting city, available time, travel pace and budget.", ideas: ["Goa coastal break", "Jaipur and nearby heritage", "Rishikesh riverside escape"], icon: Clock3, image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85", destination: "India", package: "Weekend escape or short break" },
  { number: "04", title: "Food trails & local kitchens", tag: "Meet a place through its food", description: "Build a journey around regional flavours, markets, cooking traditions and local food culture. Dietary needs and specific hosts should be discussed before confirmation.", ideas: ["Old Delhi food walk", "Kerala spice and cuisine trail", "Goan coastal food experiences"], icon: Utensils, image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85", destination: "Delhi, Kerala or Goa", package: "India food and culinary trail" },
  { number: "05", title: "Nature, walking & outdoors", tag: "Take the scenic route", description: "Explore landscapes through guided walks, nature stays and outdoor activities. Routes, permits, weather and operator safety arrangements are checked for each enquiry.", ideas: ["Meghalaya nature journey", "Himalayan walking holiday", "Wildlife and birdwatching extension"], icon: Footprints, image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1200&q=85", destination: "India", package: "Nature and outdoor journey" },
  { number: "06", title: "Creative & cultural journeys", tag: "Learn, make and connect", description: "Add more meaning to a trip with craft, photography, architecture, music and cooking interests. We will confirm the right local specialist and what is genuinely available.", ideas: ["Textile and craft traditions", "Photography-led Rajasthan", "Architecture and heritage walks"], icon: Sparkles, image: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=1200&q=85", destination: "India", package: "Creative and cultural journey" },
  { number: "07", title: "Family & senior-friendly travel", tag: "A comfortable pace for everyone", description: "Plan around different ages, mobility needs, rest time and room preferences. Tell us about any accessibility requirements so they can be checked with each provider before booking.", ideas: ["Relaxed Rajasthan with parents", "Family Kerala discovery", "Private journeys with fewer hotel changes"], icon: Heart, image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1200&q=85", destination: "India", package: "Family or senior-friendly private journey" },
  { number: "08", title: "Rail journeys & slow travel", tag: "Let the journey be part of the holiday", description: "Build a route around scenic rail connections, heritage towns and unhurried stays. Train classes, timetables, seat availability and transfers are checked for the requested dates.", ideas: ["Rajasthan by rail and road", "South India rail and heritage route", "Himalayan foothill rail extension"], icon: TrainFront, image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=85", destination: "India", package: "Rail journeys and slow travel" },
  { number: "09", title: "Wellness & Ayurveda journeys", tag: "Make space to restore and reset", description: "Explore yoga, Ayurveda and restorative stays with a focus on clear programme details. Practitioner credentials, suitability, treatment schedule, accommodation and inclusions must be verified before confirmation.", ideas: ["Goa yoga and wellness stay", "Kerala Ayurveda retreat enquiry", "Rishikesh yoga journey"], icon: Flower2, image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1200&q=85", destination: "Goa, Kerala or Rishikesh", package: "Wellness and Ayurveda journey" },
  { number: "10", title: "Wildlife & conservation journeys", tag: "Explore nature responsibly", description: "Plan around authorised parks, naturalist-led interpretation and responsible wildlife viewing. Permits, safari slots, park rules and sightings are always subject to confirmation; no wildlife encounter is guaranteed.", ideas: ["Ranthambore wildlife extension", "Birding and nature in Northeast India", "Central India national park circuit"], icon: PawPrint, image: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1200&q=85", destination: "India", package: "Wildlife and conservation journey" },
  { number: "11", title: "Festivals & seasonal journeys", tag: "Travel around a moment in the calendar", description: "Shape a trip around regional festivals, harvest seasons, cultural events or changing landscapes. Event dates, access, crowd conditions, accommodation and local arrangements must be checked for each year.", ideas: ["Rann of Kutch seasonal journey", "Rajasthan fairs and festivals", "Monsoon landscapes in the Western Ghats"], icon: CalendarDays, image: "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=1200&q=85", destination: "India", package: "Festival and seasonal journey" },
];

const steps = [
  ["Tell us what interests you", "Share your dates, starting point, group size, budget and the kind of experience you want."],
  ["We shape a practical route", "Our team reviews the request and checks which local services and operating arrangements can be confirmed."],
  ["Review everything before booking", "You receive a written proposal with the itinerary, inclusions, exclusions, price and applicable terms."],
];

export default function ExperiencesPage() {
  return (
    <main className="experience-page">
      <section className="experience-hero">
        <div className="experience-hero-image" />
        <div className="experience-hero-content">
          <div className="experience-eyebrow">TRAVEL DIFFERENTLY · INDIA</div>
          <h1>Find your way to experience India.</h1>
          <p>Not every journey needs to follow the usual route. Explore local culture, food, nature, short escapes and slower ways to travel — then let us help shape the details around you.</p>
          <div className="experience-hero-actions">
            <Link href="/#enquiry" className="experience-primary">Plan your experience <ArrowRight size={17} /></Link>
            <Link href="/#destinations" className="experience-secondary">Explore destinations</Link>
          </div>
          <span className="experience-hero-note">Tailor-made enquiries · No payment at enquiry stage</span>
        </div>
      </section>

      <section className="experience-intro">
        <div>
          <span className="experience-kicker">MORE THAN A CHECKLIST</span>
          <h2>Start with what you love. We’ll help shape the journey.</h2>
        </div>
        <p>Choose a travel style to get ideas. Each collection is a starting point, not a fixed departure or a promise that every activity is currently available. We confirm local partners, dates, services and prices before accepting a booking.</p>
      </section>

      <section className="experience-collection-grid">
        {collections.map((item) => {
          const Icon = item.icon;
          const href = `/?destination=${encodeURIComponent(item.destination)}&package=${encodeURIComponent(item.package)}#enquiry`;
          return (
            <article className="experience-card" key={item.number}>
              <div className="experience-card-image" style={{ backgroundImage: `url('${item.image}')` }}>
                <span>{item.number}</span>
                <Icon size={21} />
              </div>
              <div className="experience-card-content">
                <span className="experience-card-tag">{item.tag}</span>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
                <ul>{item.ideas.map((idea) => <li key={idea}>{idea}</li>)}</ul>
                <Link href={href} className="experience-card-link">Enquire about this experience <ArrowRight size={16} /></Link>
              </div>
            </article>
          );
        })}
      </section>

      <section className="experience-how">
        <div className="experience-how-heading">
          <span className="experience-kicker">HOW IT WORKS</span>
          <h2>A clear plan, before you commit.</h2>
          <p>We work enquiry-first. That means you can discuss your idea and review the proposal before making a payment.</p>
        </div>
        <div className="experience-step-list">
          {steps.map(([title, description], index) => (
            <div className="experience-step" key={title}>
              <span>0{index + 1}</span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="experience-cta">
        <div>
          <span className="experience-kicker">YOUR IDEA, YOUR INDIA</span>
          <h2>Have a trip in mind that you can’t find here?</h2>
          <p>Tell us what you want to experience, how many days you have and who is travelling. We’ll review what can be arranged.</p>
        </div>
        <Link href="/#enquiry" className="experience-primary">Start planning <ArrowRight size={17} /></Link>
      </section>

      <p className="experience-disclaimer">Important: The experiences on this page are inspiration and enquiry categories, not confirmed tours or fixed departures. Availability, local hosts, accommodation, transport, permits, safety arrangements, inclusions and prices are confirmed individually in writing before booking.</p>
    </main>
  );
}
