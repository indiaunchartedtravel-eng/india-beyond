import type { Metadata } from "next";
import type { ReactNode } from "react";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://india-beyond-new.vercel.app").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Wellness Retreats & Ayurveda Programmes Across India",
  description:
    "Explore complete yoga, Ayurveda, Panchakarma and wellness retreat programmes across India. Discover destinations and request programme details, dates and a personalised quotation.",
  alternates: {
    canonical: "/wellness",
  },
  openGraph: {
    title: "India Beyond Wellness | Yoga & Ayurveda Retreats Across India",
    description:
      "Discover complete yoga, Ayurveda and wellness retreat programmes across India with India Beyond.",
    type: "website",
    url: siteUrl + "/wellness",
    siteName: "India Beyond",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function WellnessLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return children;
}
