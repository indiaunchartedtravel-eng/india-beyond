import type { Metadata } from "next";
import DivisionLanding from "../components/DivisionLanding";

export const metadata: Metadata = {
  title: "Taxi Services in India | Local, One-Way & Outstation Cabs",
  description: "Request a taxi quotation from India Uncharted for local travel, airport transfers, one-way routes and Rajasthan road journeys. Compare vehicle categories and share your travel details.",
  alternates: { canonical: "https://indiauncharted.com/taxi-services" },
  openGraph: {
    title: "Taxi Services in India | India Uncharted",
    description: "Plan local transfers, sightseeing and intercity journeys with a written taxi quotation.",
    url: "https://indiauncharted.com/taxi-services",
    type: "website",
  },
};

export default function TaxiServicesPage() {
  return (
    <DivisionLanding
      eyebrow="TAXI & TRANSPORT SERVICES"
      title="A better-planned journey starts with the right ride."
      intro="Request local taxi services, airport and railway transfers, one-way journeys, sightseeing transport and multi-day road travel. Tell us where you are going, when you plan to travel and how many people are travelling. India Uncharted will check the operating arrangement and share a clear quotation before you confirm."
      note="Taxi requests are checked for each date and route. Services may be operated by India Uncharted or a confirmed local transport partner. Before booking, we state the provider, vehicle category, passenger and luggage capacity, pickup details, fare, inclusions and any additional charges. Sending an enquiry does not confirm a vehicle."
      highlights={[
        "Local city travel and planned sightseeing",
        "Airport, railway station and hotel transfers",
        "One-way intercity and outstation journeys",
        "Round trips and multi-stop road itineraries",
        "Sedan, SUV and group vehicle requests, subject to availability",
      ]}
      cards={[
        { title: "Sedan taxi", description: "Request a sedan such as a Swift Dzire for suitable point-to-point or local journeys. Vehicle and luggage capacity are confirmed for your trip.", href: "/one-way-taxi", label: "SEDAN" },
        { title: "Ertiga & family SUV", description: "Ask for a family vehicle and share passenger and luggage numbers so we can check the appropriate option.", href: "/outstation-taxi", label: "FAMILY TRAVEL" },
        { title: "Toyota Innova", description: "Request an Innova category vehicle for a longer journey or added passenger comfort, subject to availability.", href: "/outstation-taxi", label: "COMFORT" },
        { title: "Tempo Traveller", description: "For groups, share the exact passenger count and luggage requirements. Seating configuration is confirmed before booking.", href: "/tempo-traveller", label: "GROUP TRAVEL" },
        { title: "Local taxi & sightseeing", description: "Plan local transfers and sightseeing in a supported city, with pickup points and duration agreed in advance.", href: "/sightseeing", label: "CITY TRAVEL" },
        { title: "Airport & railway transfers", description: "Share your flight or train details, arrival time, passenger count and luggage for a pre-arranged transfer quote.", href: "/transfers", label: "TRANSFERS" },
        { title: "Rajasthan taxi services", description: "Enquire about transport in Jaipur, Jodhpur, Jaisalmer and Udaipur. Route and date coverage is checked individually.", href: "/rajasthan-taxi-service", label: "RAJASTHAN" },
        { title: "One-way taxi", description: "Request a one-way intercity journey with your pickup, drop-off and preferred travel date.", href: "/one-way-taxi", label: "INTERCITY" },
        { title: "Outstation & round trips", description: "Plan a multi-day journey or return trip. The quote explains driver allowance, tolls, parking and other applicable costs.", href: "/outstation-taxi", label: "ROAD JOURNEYS" },
      ]}
      steps={[
        { title: "Tell us your journey", body: "Share pickup, destination, date, time, passenger count, luggage and whether you need a one-way, local or return trip." },
        { title: "We check the vehicle", body: "Our team checks route coverage, vehicle category, provider, passenger capacity and luggage space for your dates." },
        { title: "Review your written quote", body: "We explain the total fare, inclusions, tolls, parking, driver allowance, taxes and payment terms before you decide." },
        { title: "Confirm your booking", body: "Your taxi is confirmed only after you accept the written details and receive booking confirmation." },
      ]}
      ctaLabel="Request a taxi quotation"
      ctaHref="/?interest=Taxi%20quotation#enquiry"
    />
  );
}
