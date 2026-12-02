import type { Metadata } from "next";
import PrivateTripsPage from "./PrivateTripsPage";

const site = (process.env.NEXT_PUBLIC_SITE_URL || "https://india-beyond-new.vercel.app").replace(/\\/$/, "");

export const metadata: Metadata = {
  title: "Private Trips in India | Tailor-Made Private Holidays – India Beyond",
  description: "Plan a private trip in India around your dates, interests and pace. Explore tailor-made Rajasthan, Kerala, Goa, Himalayan and multi-destination journeys with India Beyond.",
  keywords: ["private trips in India", "private India tours", "tailor made India holidays", "custom India itinerary", "private driver India", "India family holidays"],
  alternates: { canonical: site + "/private-trips-india" },
  openGraph: {
    title: "Private Trips in India | India Beyond",
    description: "Your India, your own way. Plan a private journey shaped around your dates, interests and travel style.",
    url: site + "/private-trips-india",
    siteName: "India Beyond",
    type: "website",
    images: [{ url: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1600&q=85", width: 1600, height: 900, alt: "Rajasthan fort and heritage city in India" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Private Trips in India | India Beyond",
    description: "Plan a tailor-made private journey through India at your own pace."
  }
};

export default function Page() {
  return <PrivateTripsPage />;
}
