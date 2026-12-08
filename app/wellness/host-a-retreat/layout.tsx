import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Host a Yoga or Wellness Retreat in India",
  description: "Bring your yoga, meditation or wellness group to India. Share your preferred destination, dates, group size, practice space and accommodation needs to plan a retreat stay.",
  alternates: { canonical: "/wellness/host-a-retreat" },
  openGraph: {
    title: "Host a Retreat in India | India Beyond",
    description: "Planning a group retreat in India? Enquire about destinations, accommodation, practice spaces, meals and transport.",
    type: "website",
    url: "/wellness/host-a-retreat",
    siteName: "India Beyond",
  },
  robots: { index: true, follow: true },
};

export default function HostRetreatLayout({ children }: Readonly<{ children: ReactNode }>) {
  return children;
}
