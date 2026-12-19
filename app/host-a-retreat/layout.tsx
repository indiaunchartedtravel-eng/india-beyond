import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Host a Retreat in Goa, India | Yoga & Wellness Venues | India Uncharted",
  description: "Host a yoga, meditation or wellness retreat in Goa with India Uncharted. Explore Alpa Viram Retreat and Nalanda Retreat, group accommodation, yoga spaces, meals, wellness options and retreat planning support.",
  alternates: { canonical: "https://indiauncharted.com/host-a-retreat" },
  openGraph: {
    title: "Host a Yoga or Wellness Retreat in Goa | India Uncharted",
    description: "Plan a Goa retreat for your own community. Discuss accommodation, practice space, meals and group arrangements with India Uncharted.",
    url: "https://indiauncharted.com/host-a-retreat",
    type: "website"
  }
};

export default function HostRetreatLayout({ children }: { children: ReactNode }) {
  return children;
}
