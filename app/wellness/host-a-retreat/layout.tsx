import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Host a Yoga Retreat in India | Group Retreat Planning & Support",
  description: "Bring your yoga, meditation or wellness group to India. Explore Goa, Kerala, Rishikesh, Himachal and more. India Beyond helps coordinate venues, accommodation, meals, transfers and retreat arrangements.",
  keywords: [
    "host a yoga retreat in India",
    "organise a yoga retreat in India",
    "group yoga retreat India",
    "yoga retreat venue India",
    "retreat planning India",
    "wellness group travel India",
    "host a wellness retreat in India"
  ],
  alternates: { canonical: "/wellness/host-a-retreat" },
  openGraph: {
    title: "Host a Yoga Retreat in India | India Beyond",
    description: "Bring your group to India. Explore destinations and get help planning accommodation, yoga space, meals, transfers and local retreat arrangements.",
    type: "website",
    url: "https://india-beyond.vercel.app/wellness/host-a-retreat",
    siteName: "India Beyond"
  },
  robots: { index: true, follow: true }
};

export default function HostRetreatLayout({ children }: Readonly<{ children: ReactNode }>) {
  return children;
}
