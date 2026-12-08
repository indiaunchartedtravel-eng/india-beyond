import type { Metadata } from "next";
import type { ReactNode } from "react";
import WellnessFooter from "./WellnessFooter";
import WellnessHeader from "./WellnessHeader";

export const metadata: Metadata = {
  title: "Yoga, Ayurveda & Wellness Retreats Across India",
  description: "Discover yoga retreats, Ayurveda centres, Panchakarma programmes and complete wellness holidays across India. Compare destinations and send an enquiry for programme details and a personalised quotation.",
  alternates: { canonical: "/wellness" },
  openGraph: {
    title: "India Wellness & Ayurveda Retreats | India Beyond",
    description: "Explore wellness destinations, yoga retreats, Ayurveda centres and hosted retreat options across India.",
    type: "website",
    url: "/wellness",
    siteName: "India Beyond",
  },
  robots: { index: true, follow: true },
};

export default function WellnessLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <><WellnessHeader />{children}<WellnessFooter /></>;
}
