import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { default: "Wellness & Ayurveda Holidays in Goa", template: "%s | India Beyond Wellness" },
  description: "Explore yoga holidays, Ayurveda experiences, Panchakarma programmes and hosted wellness retreats in Goa with India Beyond. Enquire directly for dates, room options and personalised prices.",
  alternates: { canonical: "/wellness" },
  openGraph: {
    title: "India Beyond Wellness | Yoga & Ayurveda Holidays in Goa",
    description: "Explore yoga, Ayurveda, Panchakarma and coastal wellness stays in Goa, India.",
    type: "website",
    url: "https://india-beyond.vercel.app/wellness"
  }
};

export default function WellnessLayout({ children }: { children: ReactNode }) {
  return children;
}
