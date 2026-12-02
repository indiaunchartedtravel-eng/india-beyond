import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, MapPin, CalendarDays, Compass } from "lucide-react";
import { destinations } from "@/lib/travel-data";

export const metadata: Metadata = {
  title: { absolute: "India Tours & Private Holidays | India Beyond" },
  description: "Explore private India holidays, Rajasthan tours, Golden Triangle journeys, Himalayan escapes and South India itineraries. Plan a personalised trip with India Beyond.",
  alternates: { canonical: "/tours" },
  openGraph: {
    title: "India Tours & Private Holidays | India Beyond",
    description: "Discover India through private holidays, cultural journeys and carefully paced regional itineraries.",
    type: "website",
  },
};

const destinationImages: Record<string, string> = {
  rajasthan: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=80",
  kerala: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80",
  goa: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80",
  kashmir: "https://images.unsplash.com/photo-1595815771614-ade9d9b8d6e1?auto=format&fit=crop&w=900&q=80",
  ladakh: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=80",
  uttarakhand: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  varanasi: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=900&q=80",
};

export default function ToursPage() {
  return (
    <main className="min-h-screen bg-[#f8f7f2] text-[#19332d]">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e6e8e1] bg-white px-[6%] py-5">
        <Link href="/" className="font-semibold tracking-[.12em] text-[#244c43]">INDIA BEYOND</Link>
        <nav className="flex flex-wrap items-center gap-5 text-sm text-[#52635b]">
          <Link href="/tours">India tours</Link>
          <Link href="/group-departures">Group departures</Link>
          <Link href="/destinations/rajasthan">Destinations</Link>
          <Link href="/wellness">Wellness</Link>
          <Link href="/wellness/host-a-retreat">Host a retreat</Link>
        </nav>
        <Link href="/#enquiry" className="rounded bg-[#244c43] px-4 py-3 text-sm font-semibold text-white">Plan your trip <ArrowRight className="ml-2 inline" size={15}/></Link>
      </header>

      <section className="relative overflow-hidden bg-[#173b32] px-6 py-24 text-white md:px-[8%] md:py-32">
        <div className="absolute inset-0 opacity-25" style={{backgroundImage:"linear-gradient(90deg,rgba(10,31,26,.9),rgba(10,31,26,.25)),url(https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=2200&q=85)",backgroundSize:"cover",backgroundPosition:"center"}}/>
        <div className="relative mx-auto max-w-4xl">
          <p className="mb-5 text-xs font-bold tracking-[.25em] text-[#e5c99b]">PRIVATE HOLIDAYS · CULTURAL JOURNEYS · GROUP TOURS</p>
          <h1 className="max-w-3xl font-serif text-5xl font-medium leading-tight md:text-7xl">Discover India,<br/><i>your own way.</i></h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85">From Rajasthan’s royal cities and the Golden Triangle to Himalayan landscapes and South India’s coast, plan a journey shaped around your interests and pace.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/#enquiry" className="rounded bg-[#e5c99b] px-6 py-4 font-semibold text-[#19332d]">Plan a private holiday <ArrowRight className="ml-2 inline" size={16}/></Link>
            <Link href="/group-departures" className="rounded border border-white/60 px-6 py-4 font-semibold text-white">Explore group departures</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="mb-9 max-w-2xl">
          <p className="text-xs font-bold tracking-[.2em] text-[#987544]">EXPLORE INDIA</p>
          <h2 className="mt-3 font-serif text-4xl">Choose where your journey begins.</h2>
          <p className="mt-4 leading-7 text-[#62716a]">Browse regional inspiration, then tell us your dates, interests and travel style. Each itinerary can be adapted to your needs.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination) => (
            <article key={destination.slug} className="overflow-hidden rounded-lg border border-[#e4e6df] bg-white">
              <div className="h-48 bg-[#dfe7df]" style={{backgroundImage: "linear-gradient(0deg,rgba(16,43,36,.22),rgba(16,43,36,.02)),url(" + (destinationImages[destination.slug] || "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=900&q=80") + ")",backgroundSize:"cover",backgroundPosition:"center"}}/>
              <div className="p-6">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#987544]"><MapPin size={14}/>{destination.region}</p>
                <h3 className="mt-3 font-serif text-2xl">{destination.name}</h3>
                <p className="mt-3 text-sm leading-6 text-[#62716a]">{destination.intro}</p>
                <p className="mt-4 flex items-center gap-2 text-xs text-[#62716a]"><CalendarDays size={14}/> Suggested: {destination.suggestedDays}</p>
                <Link href={"/destinations/"+destination.slug} className="mt-5 inline-flex items-center gap-2 font-semibold text-[#244c43]">Explore destination <ArrowRight size={15}/></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#e9eee7] px-6 py-16 md:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-8 md:grid-cols-2">
          <div><p className="text-xs font-bold tracking-[.2em] text-[#987544]">HOW WE PLAN</p><h2 className="mt-3 font-serif text-4xl">A trip that fits you.</h2><p className="mt-4 leading-7 text-[#52635b]">Tell us what you want to see, how long you have and the way you like to travel. We’ll help shape a route and provide a clear written proposal before you confirm.</p></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded bg-white p-5"><Compass/><h3 className="mt-3 font-semibold">Private journeys</h3><p className="mt-2 text-sm text-[#62716a]">Flexible routes, dates and travel pace.</p></div>
            <div className="rounded bg-white p-5"><CalendarDays/><h3 className="mt-3 font-semibold">Group departures</h3><p className="mt-2 text-sm text-[#62716a]">See scheduled journeys and enquire about places.</p></div>
          </div>
        </div>
      </section>
    </main>
  );
}
