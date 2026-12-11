import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Host a Yoga or Wellness Retreat in Goa | India Uncharted",
  description: "Bring your yoga, meditation or wellness group to Goa. Explore retreat accommodation and practice-space options at Alpa Viram Retreat, with arrangements confirmed around your dates and group.",
  alternates: { canonical: "https://indiauncharted.com/host-a-retreat" },
  openGraph: {
    title: "Host Your Retreat in Goa | India Uncharted",
    description: "Plan a Goa retreat for your own community. Discuss accommodation, practice space, meals and group arrangements with India Uncharted.",
    url: "https://indiauncharted.com/host-a-retreat",
    type: "website"
  }
};

export default function HostRetreatLayout({ children }: { children: ReactNode }) {
  return children;
}
