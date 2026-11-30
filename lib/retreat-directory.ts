export type RetreatCentre = {
  name: string;
  place: string;
  type: string[];
  setting: string;
  note: string;
  sourceNote: string;
  featured?: boolean;
};
export type RetreatDestination = {
  slug: string;
  name: string;
  intro: string;
  bestFor: string[];
  experiences: string[];
  centres: RetreatCentre[];
};
const directorySource = "Names are drawn from public retreat and Ayurveda centre directories; current operation and provider details must be reconfirmed.";
export const retreatDestinations: RetreatDestination[] = [
  {
    slug: "kerala",
    name: "Kerala",
    intro: "Kerala is a natural starting point for travellers researching traditional Ayurveda, longer wellness stays and yoga by the coast or backwaters. Compare the setting and programme you want before contacting a centre.",
    bestFor: ["Ayurveda and Panchakarma research", "Coastal and backwater wellness stays", "Yoga, nature and slower travel"],
    experiences: ["Practitioner-led Ayurveda programmes, subject to each centre", "Yoga and meditation", "Backwater, hill and coastal stays"],
    centres: [
      { name: "Somatheeram Ayurveda Village", place: "Kovalam area", type: ["Ayurveda", "Panchakarma"], setting: "Coastal wellness resort", note: "A long-established Ayurveda resort name listed in specialist centre directories. Ask the centre to confirm current programmes, practitioner details and availability.", sourceNote: directorySource },
      { name: "Kairali – The Ayurvedic Healing Village", place: "Palakkad", type: ["Ayurveda", "Panchakarma"], setting: "Residential Ayurveda village", note: "A centre to research for structured Ayurveda stays. Confirm the clinical team, programme length, room options and current inclusions directly.", sourceNote: directorySource },
      { name: "The Nattika Beach Ayurveda Resort", place: "Thrissur district", type: ["Ayurveda", "Panchakarma"], setting: "Beachside Ayurveda resort", note: "A coastal option to compare for longer stays and traditional Ayurveda services. Treatment suitability is decided by the responsible practitioner.", sourceNote: directorySource },
      { name: "Dr. Franklin’s Panchakarma Institute", place: "Thiruvananthapuram", type: ["Ayurveda", "Panchakarma"], setting: "Ayurveda institute", note: "A specialist name to investigate when comparing Panchakarma options. Ask for current practitioner credentials, assessment process and a written treatment plan.", sourceNote: directorySource },
      { name: "Kalari Kovilakom", place: "Palakkad", type: ["Ayurveda", "Panchakarma"], setting: "Heritage Ayurveda retreat", note: "A heritage-setting option for travellers researching immersive Ayurveda stays. Verify current programme operation and all inclusions before enquiry.", sourceNote: directorySource },
      { name: "Nagarjuna Ayurvedic Centre", place: "Kalady, Ernakulam district", type: ["Ayurveda"], setting: "Ayurveda centre", note: "A centre name appearing in regional Ayurveda listings. Contact the provider to verify current services, location and suitability process.", sourceNote: directorySource },
      { name: "Krishnendu Ayurveda Hospital", place: "Alappuzha district", type: ["Ayurveda", "Panchakarma"], setting: "Ayurveda hospital", note: "A hospital-style option to research for practitioner-led care. Confirm clinical services and accommodation arrangements directly.", sourceNote: directorySource }
    ]
  },
  {
    slug: "uttarakhand",
    name: "Uttarakhand",
    intro: "Rishikesh, Haridwar and the Himalayan foothills attract travellers looking for yoga, meditation, ashram stays and selected Ayurveda programmes. Choose between a structured yoga school, a quiet retreat or a practitioner-led wellness centre.",
    bestFor: ["Yoga and meditation retreats", "Ashram and spiritual stays", "Himalayan wellness and nature breaks"],
    experiences: ["Daily yoga and meditation", "Traditional wellness consultations where offered", "River, foothill and mountain experiences"],
    centres: [
      { name: "Parmarth Niketan", place: "Rishikesh", type: ["Yoga", "Meditation", "Ashram"], setting: "Riverside ashram", note: "A well-known ashram option for spiritual and yoga-focused stays. Check current accommodation, programme calendar and visitor requirements.", sourceNote: directorySource },
      { name: "Ananda in the Himalayas", place: "Narendra Nagar", type: ["Ayurveda", "Wellness"], setting: "Luxury Himalayan wellness resort", note: "A high-end wellness resort to compare for structured stays. Request current programme details, practitioner information and full pricing.", sourceNote: directorySource },
      { name: "Naturoville Wellness Resort", place: "Haridwar area", type: ["Ayurveda", "Wellness"], setting: "Wellness resort", note: "A resort-style option to research for Ayurveda and wellness stays. Verify specific services and medical oversight before booking.", sourceNote: directorySource }
    ]
  },
  {
    slug: "karnataka",
    name: "Karnataka",
    intro: "Karnataka offers yoga destinations, nature-led retreats and Ayurveda centres around Mysuru, Bengaluru, Udupi and the Western Ghats. It can suit travellers who want a wellness stay alongside heritage or nature.",
    bestFor: ["Yoga practice around Mysuru", "Nature-led wellness stays", "Ayurveda and Panchakarma research"],
    experiences: ["Yoga and meditation", "Ayurveda consultations where available", "Nature, heritage and slow travel"],
    centres: [
      { name: "Shathayu Ayurveda Yoga Retreat", place: "Devanahalli, Bengaluru area", type: ["Ayurveda", "Yoga"], setting: "Ayurveda and yoga retreat", note: "A centre listed in specialist Ayurveda retreat directories. Confirm the current practitioner team, services and accommodation before enquiry.", sourceNote: directorySource },
      { name: "Shreyas Retreat", place: "Nelamangala, Bengaluru area", type: ["Yoga", "Wellness"], setting: "Residential yoga and wellness retreat", note: "A retreat to research for yoga-led stays. Ask for the current schedule, teacher details, room options and full inclusions.", sourceNote: directorySource },
      { name: "AyurYoga Eco-Ashram", place: "Kabini region", type: ["Ayurveda", "Yoga", "Ashram"], setting: "Nature and ashram setting", note: "A nature-led option listed in an Ayurveda retreat directory. Verify current programme format, transport and stay details.", sourceNote: directorySource }
    ]
  },
  {
    slug: "maharashtra",
    name: "Maharashtra",
    intro: "Maharashtra is worth exploring for wellness breaks close to Pune and Mumbai, including nature resorts, Ayurveda-led stays and longer retreats in the hills. It works well for short breaks as well as planned programmes.",
    bestFor: ["Wellness breaks near Pune and Mumbai", "Nature and hill retreats", "Ayurveda and restorative stays"],
    experiences: ["Ayurveda and wellness programmes where offered", "Yoga, movement and meditation", "Forest, lake and hill settings"],
    centres: [
      { name: "Atmantan Wellness Centre", place: "Mulshi, near Pune", type: ["Wellness", "Yoga"], setting: "Lakeside wellness resort", note: "A resort-style wellness option listed in specialist directories. Confirm current programme details, practitioner services and price inclusions.", sourceNote: directorySource },
      { name: "Dharana at Shillim", place: "Shillim, Maval", type: ["Wellness", "Yoga"], setting: "Nature and luxury wellness retreat", note: "A nature-led retreat option to compare for restorative stays. Ask for the current programme menu and what is included in the rate.", sourceNote: directorySource },
      { name: "Fazlani Nature’s Nest", place: "Lonavala region", type: ["Ayurveda", "Wellness"], setting: "Nature resort", note: "A nature resort appearing in specialist Ayurveda listings. Verify which Ayurveda services are currently offered and who provides them.", sourceNote: directorySource }
    ]
  },
  {
    slug: "goa",
    name: "Goa",
    intro: "Goa combines beachside yoga, restorative holidays and Ayurveda-focused stays. Mandrem and the wider North Goa coast can suit travellers who want a relaxed beach setting; South Goa offers a quieter coastal feel.",
    bestFor: ["Beach yoga and meditation", "Ayurveda and Panchakarma enquiries", "Coastal wellness holidays"],
    experiences: ["Yoga and meditation", "Ayurveda and Panchakarma enquiries", "Beach walks, local food and slow travel"],
    centres: [
      { name: "Nalanda Retreat", place: "Mandrem, North Goa", type: ["Yoga", "Ayurveda", "Panchakarma"], setting: "Beachside wellness retreat", note: "India Beyond’s featured Goa retreat option. The retreat has been presented with yoga, Ayurveda and Panchakarma stays; confirm current room, practitioner, programme, price and availability details before accepting an enquiry.", sourceNote: "Featured provider information supplied by the India Beyond project owner.", featured: true },
      { name: "KARE Ayurveda & Yoga Retreat", place: "Colva, South Goa", type: ["Ayurveda", "Yoga"], setting: "Ayurveda and yoga retreat", note: "A Goa centre appearing in public retreat listings. Confirm current services, practitioner details and stay arrangements directly.", sourceNote: directorySource },
      { name: "Sree Shanti Wellness", place: "Nerul, North Goa", type: ["Ayurveda", "Wellness"], setting: "Wellness centre", note: "A centre name listed in public retreat directories. Verify current programme availability and exact services with the provider.", sourceNote: directorySource },
      { name: "Bhakti Kutir", place: "Palolem, South Goa", type: ["Yoga", "Wellness"], setting: "Nature and yoga retreat setting", note: "A nature-led stay listed in public retreat directories. Confirm whether the current offering matches your intended retreat dates and needs.", sourceNote: directorySource }
    ]
  }
];
export const destinationBySlug = (slug: string) => retreatDestinations.find((destination) => destination.slug === slug);
