import type { Metadata } from "next";
import type { ReactNode } from "react";
import WellnessFooter from "./WellnessFooter";

export const metadata: Metadata = {
  title: "Wellness & Ayurveda Holidays in Goa",
  description:
    "Explore yoga holidays, Ayurveda experiences, Panchakarma enquiries and hosted retreats in Goa with India Beyond Wellness. Request programme details, dates and a personalised quotation.",
  alternates: {
    canonical: "/wellness",
  },
  openGraph: {
    title: "India Beyond Wellness | Yoga & Ayurveda Holidays in Goa",
    description:
      "Discover Goa wellness stays, yoga holidays, Ayurveda programme enquiries and retreat hosting with India Beyond.",
    type: "website",
    url: "https://india-beyond.vercel.app/wellness",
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
  return <>{children}<WellnessFooter /></>;
}
