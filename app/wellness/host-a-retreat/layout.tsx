import type { Metadata } from "next";
import type { ReactNode } from "react";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://india-beyond-new.vercel.app").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Host a Yoga or Wellness Retreat in Goa",
  description:
    "Bring your own yoga, meditation or wellness group to Goa. Share your preferred dates, group size and accommodation needs with India Beyond to discuss a retreat stay.",
  alternates: {
    canonical: "/wellness/host-a-retreat",
  },
  openGraph: {
    title: "Host Your Retreat in Goa | India Beyond Wellness",
    description:
      "Planning a group retreat? Enquire about a Goa stay for your yoga, meditation or wellness community.",
    type: "website",
    url: siteUrl + "/wellness/host-a-retreat",
    siteName: "India Beyond",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function HostRetreatLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return children;
}
