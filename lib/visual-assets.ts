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
} as const;

const photoPool = [
  // Wikimedia Commons destination photographs
  travelPhotoSources.jaipur.url, travelPhotoSources.jodhpur.url, travelPhotoSources.jaisalmer.url,
  travelPhotoSources.thar.url, travelPhotoSources.udaipur.url, travelPhotoSources.ranthambore.url,
  travelPhotoSources.jaswantThada.url, travelPhotoSources.jodhpurMarket.url, travelPhotoSources.blueCity.url,
  travelPhotoSources.mandore.url, travelPhotoSources.goa.url, travelPhotoSources.kerala.url,
  travelPhotoSources.kashmir.url, travelPhotoSources.ladakh.url, travelPhotoSources.varanasi.url,
  travelPhotoSources.rishikesh.url, travelPhotoSources.hampi.url, travelPhotoSources.varkala.url,
  travelPhotoSources.agra.url, travelPhotoSources.amritsar.url, travelPhotoSources.tamilNadu.url,
  travelPhotoSources.andaman.url, travelPhotoSources.darjeeling.url, travelPhotoSources.khajuraho.url,
  travelPhotoSources.konark.url,
  // Additional distinct editorial photographs already used and curated for this site
  "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1599447292180-45fd84092ef4?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1540555700478-4be289fbeeef?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1400&q=85",
];

export function uniqueTravelPhoto(index: number, _width = 900): string {
  const safeIndex = ((index % photoPool.length) + photoPool.length) % photoPool.length;
  return photoPool[safeIndex];
}

const valueForPhoto = (region: string) => region.toLowerCase().replace(/_/g, "-");\n\nexport function travelPhotoForRegion(region: string, index = 0): string {
  // Distinct editorial images for Goa's principal destination pages.
  if (valueForPhoto(region).includes("panaji")) return "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1400&q=85";
  if (valueForPhoto(region).includes("old-goa") || valueForPhoto(region).includes("old goa")) return "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1400&q=85";
  if (valueForPhoto(region).includes("south-goa") || valueForPhoto(region).includes("south goa")) return "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1400&q=85";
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
  if (value.includes("agra") || value.includes("taj mahal") || value.includes("delhi")) return travelPhotoSources.agra.url;
  if (value.includes("amritsar") || value.includes("golden temple")) return travelPhotoSources.amritsar.url;
  if (value.includes("tamil nadu") || value.includes("madurai") || value.includes("meenakshi")) return travelPhotoSources.tamilNadu.url;
  if (value.includes("andaman") || value.includes("nicobar") || value.includes("havelock")) return travelPhotoSources.andaman.url;
  if (value.includes("darjeeling") || value.includes("tea gardens")) return travelPhotoSources.darjeeling.url;
  if (value.includes("khajuraho")) return travelPhotoSources.khajuraho.url;
  if (value.includes("konark") || value.includes("puri") || value.includes("odisha")) return travelPhotoSources.konark.url;
  if (value.includes("rajasthan")) return photoPool[index % 5];
  return photoPool[index % photoPool.length];
}
