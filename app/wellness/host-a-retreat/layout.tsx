import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Host a Retreat in Goa",
  description: "Plan a hosted yoga, meditation or wellness retreat in Goa. Share your dates and group requirements, then review confirmed venue, accommodation, services and pricing with India Beyond.",
  alternates: { canonical: "/wellness/host-a-retreat" },
  openGraph: {
    title: "Host a Retreat in Goa | India Beyond Wellness",
    description: "Discuss your retreat dates, group size, accommodation and programme requirements in Goa.",
    type: "website",
    url: "https://india-beyond.vercel.app/wellness/host-a-retreat"
  }
};

export default function HostARetreatLayout({ children }: { children: ReactNode }) {
  return children;
}
