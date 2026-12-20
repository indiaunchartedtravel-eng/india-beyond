// Verified, real destination photographs from Wikimedia Commons.
// Keep destination-specific mapping in travelPhotoForRegion; do not use random stock photos for named places.
const commons = (file: string, width = 1400) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`;

export const travelPhotoSources = {
  jaipur: { url: commons("Hawa Mahal. Jaipur.jpg"), alt: "Hawa Mahal in Jaipur, Rajasthan" },
  jodhpur: { url: commons("Mehrangarh Fort - Jodhpur.jpg"), alt: "Mehrangarh Fort overlooking Jodhpur, Rajasthan" },
  jaswantThada: { url: commons("Jaswant Thada (Jodhpur).jpg"), alt: "Jaswant Thada marble cenotaph in Jodhpur" },
  jodhpurMarket: { url: commons("Clock Tower of Sardar Market, Jodhpur.jpg"), alt: "Clock Tower at Sardar Market in Jodhpur" },
  blueCity: { url: commons('Jodhpur - the "blue city" (5317224553).jpg'), alt: "Blue-painted houses in Jodhpur's old city" },
  mandore: { url: commons("Royal cenotaph, Mandore Gardens, Jodhpur.jpg"), alt: "Royal cenotaph in Mandore Gardens near Jodhpur" },
  jaisalmer: { url: commons("Jaisalmerfort.jpg"), alt: "Jaisalmer Fort in the Thar Desert, Rajasthan" },
  thar: { url: commons("TharDesert.jpg"), alt: "Sam Sand Dunes in the Thar Desert near Jaisalmer" },
  udaipur: { url: commons("City palace (Udaipur).jpg"), alt: "City Palace on Lake Pichola in Udaipur" },
  ranthambore: { url: commons("A tiger at Ranthambore National Park.jpg"), alt: "Tiger photographed in Ranthambore National Park" },
  goa: { url: commons("Goa beaches.jpg"), alt: "Coastal beach scenery in Goa, India" },
  kerala: { url: commons("Kerala backwaters houseboat.jpg"), alt: "Traditional houseboat on Kerala backwaters" },
  kashmir: { url: commons("Shikara Dal Lake.jpg"), alt: "Shikara boat on Dal Lake in Srinagar, Kashmir" },
  ladakh: { url: commons("Pangong lake, Ladakh.jpg"), alt: "Pangong Lake in Ladakh" },
  varanasi: { url: commons("View of the ghats at Varanasi.jpg"), alt: "Ghats along the Ganges in Varanasi" },
  rishikesh: { url: commons("Ganga at Rishikesh.jpg"), alt: "The Ganges and Lakshman Jhula bridge in Rishikesh" },
  hampi: { url: commons("Virupaksha Temple, Hampi.jpg"), alt: "Virupaksha Temple in the heritage landscape of Hampi, Karnataka" },
  varkala: { url: commons("Varkala beach Kerala.jpg"), alt: "Varkala beach on the Kerala coast" },
  agra: { url: commons("Taj Mahal in Agra,India.jpg"), alt: "The Taj Mahal in Agra, Uttar Pradesh" },
  amritsar: { url: commons("Golden Temple (Amritsar).jpg"), alt: "Golden Temple in Amritsar, Punjab" },
  tamilNadu: { url: commons("Meenakshi Temple, Madurai, India.jpg"), alt: "Meenakshi Temple in Madurai, Tamil Nadu" },
  andaman: { url: commons("Radhanagar Beach, Havelock Island,Andaman.jpg"), alt: "Radhanagar Beach on Havelock Island in the Andaman Islands" },
  darjeeling: { url: commons("DarjeelingTeaGardens.jpg"), alt: "Tea gardens in Darjeeling, West Bengal" },
  khajuraho: { url: commons("Khajuraho temples.jpg"), alt: "Historic temple complex at Khajuraho, Madhya Pradesh" },
  konark: { url: commons("Konark Sun Temple in Odisha.jpg"), alt: "Konark Sun Temple in Odisha, eastern India" },
  delhi: { url: commons("Humayun's Tomb in Delhi, India.jpg"), alt: "Humayun's Tomb in Delhi, India" },
  pushkar: { url: commons("Pushkar, India, Pushkar Lake Ghats.jpg"), alt: "Sacred ghats beside Pushkar Lake in Rajasthan" },
  indianFood: { url: commons("Indian food thali.jpg"), alt: "Traditional Indian thali with regional dishes" },
  blockPrinting: { url: commons("Hand-carved teak wood printing block used in Bagru Rajasthan.jpg"), alt: "Traditional hand-carved block used by Bagru textile printers in Rajasthan" },
  yogaGoa: { url: commons("Yoga Teacher Training in India.jpg"), alt: "Yoga practitioners training in Goa, India" },
  ayurvedaKerala: { url: commons("Ayurveda kerala healthcare.jpg"), alt: "Traditional Ayurveda healthcare in Kerala" },
  indiaTaxi: { url: commons("Mumbai, India, Mumbai taxi (taxicab).jpg"), alt: "A traditional taxi on a city street in India" },
} as const;

const photoPool = [
  travelPhotoSources.jodhpur.url, travelPhotoSources.jaisalmer.url, travelPhotoSources.jaipur.url,
  travelPhotoSources.udaipur.url, travelPhotoSources.pushkar.url, travelPhotoSources.agra.url,
  travelPhotoSources.delhi.url, travelPhotoSources.ranthambore.url, travelPhotoSources.goa.url,
  travelPhotoSources.kerala.url, travelPhotoSources.kashmir.url, travelPhotoSources.ladakh.url,
  travelPhotoSources.varanasi.url, travelPhotoSources.rishikesh.url, travelPhotoSources.hampi.url,
  travelPhotoSources.varkala.url, travelPhotoSources.amritsar.url, travelPhotoSources.tamilNadu.url,
  travelPhotoSources.andaman.url, travelPhotoSources.darjeeling.url, travelPhotoSources.khajuraho.url,
  travelPhotoSources.konark.url, travelPhotoSources.indianFood.url, travelPhotoSources.blockPrinting.url,
  travelPhotoSources.yogaGoa.url, travelPhotoSources.ayurvedaKerala.url,
];

export function uniqueTravelPhoto(index: number, _width = 900): string {
  const safeIndex = ((index % photoPool.length) + photoPool.length) % photoPool.length;
  return photoPool[safeIndex];
}

const valueForPhoto = (region: string) => region.toLowerCase().replace(/_/g, "-");

export function travelPhotoForRegion(region: string, index = 0): string {
  // Distinct editorial images for Goa's principal destination pages.
  if (valueForPhoto(region).includes("panaji")) return travelPhotoSources.goa.url;
  if (valueForPhoto(region).includes("old-goa") || valueForPhoto(region).includes("old goa")) return travelPhotoSources.goa.url;
  if (valueForPhoto(region).includes("south-goa") || valueForPhoto(region).includes("south goa")) return travelPhotoSources.goa.url;
  const value = valueForPhoto(region);
  if (value.includes("ranthambore") || value.includes("sawai madhopur") || value.includes("wildlife")) return travelPhotoSources.ranthambore.url;
  if (value.includes("jaisalmer") || value.includes("thar") || value.includes("desert")) return index % 2 ? travelPhotoSources.thar.url : travelPhotoSources.jaisalmer.url;
  if (value.includes("jodhpur") || value.includes("marwar")) return travelPhotoSources.jodhpur.url;
  if (value.includes("jaipur") || value.includes("pink city")) return travelPhotoSources.jaipur.url;
  if (value.includes("udaipur") || value.includes("mewar")) return travelPhotoSources.udaipur.url;
  if (value.includes("goa")) return travelPhotoSources.goa.url;
  if (value.includes("kerala") || value.includes("kochi") || value.includes("munnar") || value.includes("alleppey") || value.includes("backwater")) return travelPhotoSources.kerala.url;
  if (value.includes("kashmir") || value.includes("srinagar") || value.includes("pahalgam") || value.includes("gulmarg")) return travelPhotoSources.kashmir.url;
  if (value.includes("ladakh") || value.includes("leh") || value.includes("pangong") || value.includes("nubra")) return travelPhotoSources.ladakh.url;
  if (value.includes("varanasi") || value.includes("kashi")) return travelPhotoSources.varanasi.url;
  if (value.includes("rishikesh") || value.includes("haridwar") || value.includes("uttarakhand") || value.includes("ganga")) return travelPhotoSources.rishikesh.url;
  if (value.includes("hampi") || value.includes("karnataka") || value.includes("badami")) return travelPhotoSources.hampi.url;
  if (value.includes("varkala") || value.includes("kollam") || value.includes("munroe island")) return travelPhotoSources.varkala.url;
  if (value.includes("delhi")) return travelPhotoSources.delhi.url;
  if (value.includes("agra") || value.includes("taj mahal")) return travelPhotoSources.agra.url;
  if (value.includes("pushkar")) return travelPhotoSources.pushkar.url;
  if (value.includes("amritsar") || value.includes("golden temple")) return travelPhotoSources.amritsar.url;
  if (value.includes("tamil nadu") || value.includes("madurai") || value.includes("meenakshi")) return travelPhotoSources.tamilNadu.url;
  if (value.includes("andaman") || value.includes("nicobar") || value.includes("havelock")) return travelPhotoSources.andaman.url;
  if (value.includes("darjeeling") || value.includes("tea gardens")) return travelPhotoSources.darjeeling.url;
  if (value.includes("khajuraho")) return travelPhotoSources.khajuraho.url;
  if (value.includes("konark") || value.includes("puri") || value.includes("odisha")) return travelPhotoSources.konark.url;
  if (value.includes("rajasthan")) return photoPool[index % 5];
  return photoPool[index % photoPool.length];
}
