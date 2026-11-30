import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Wellness & Ayurveda Holidays in Goa",
  description:
    "Explore yoga holidays, Ayurveda experiences, Panchakarma enquiries and hosted retreats in Goa with India Uncharted Wellness. Request programme details, dates and a personalised quotation.",
  alternates: {
    canonical: "/wellness",
  },
  openGraph: {
    title: "India Uncharted Wellness | Yoga & Ayurveda Holidays in Goa",
    description:
      "Discover Goa wellness stays, yoga holidays, Ayurveda programme enquiries and retreat hosting with India Uncharted.",
    type: "website",
    url: "https://indiauncharted.com/wellness",
    siteName: "India Uncharted",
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
