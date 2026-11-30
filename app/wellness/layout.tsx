import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Yoga Retreats & Ayurveda Holidays in India | Goa, Kerala & More",
  description: "Explore yoga retreats, Ayurveda holidays, Panchakarma enquiries and restorative wellness stays in India. Discover Goa, Kerala and Himalayan destinations, then request programme details, dates, inclusions and a written quotation.",
  keywords: ["yoga retreats in India", "Ayurveda retreats India", "Panchakarma retreat India", "wellness holidays India", "yoga retreat Goa", "Ayurveda Kerala", "meditation retreats India"],
  alternates: { canonical: "/wellness" },
  openGraph: { title: "Yoga & Ayurveda Retreats in India | India Beyond", description: "Explore yoga holidays, traditional Ayurveda experiences and restorative wellness stays across India.", type: "website", url: "https://india-beyond.vercel.app/wellness", siteName: "India Beyond", locale: "en_IN" },
  robots: { index: true, follow: true }
};

export default function WellnessLayout({ children }: Readonly<{ children: ReactNode }>) { return children; }