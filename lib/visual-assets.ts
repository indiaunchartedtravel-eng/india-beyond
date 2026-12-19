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
  ranthambore: { url: commons("Tiger Ranthambore.jpg"), alt: "Tiger photographed in Ranthambore National Park" },
} as const;

const photoPool = [
  travelPhotoSources.jaipur.url,
  travelPhotoSources.jodhpur.url,
  travelPhotoSources.jaisalmer.url,
  travelPhotoSources.thar.url,
  travelPhotoSources.udaipur.url,
  travelPhotoSources.ranthambore.url,
  travelPhotoSources.jaswantThada.url,
  travelPhotoSources.jodhpurMarket.url,
  travelPhotoSources.blueCity.url,
  travelPhotoSources.mandore.url,
];

export function uniqueTravelPhoto(index: number, _width = 900): string {
  const safeIndex = ((index % photoPool.length) + photoPool.length) % photoPool.length;
  return photoPool[safeIndex];
}

export function travelPhotoForRegion(region: string, index = 0): string {
  const value = region.toLowerCase();
  if (value.includes("ranthambore") || value.includes("sawai madhopur") || value.includes("wildlife")) return travelPhotoSources.ranthambore.url;
  if (value.includes("jaisalmer") || value.includes("thar") || value.includes("desert")) return index % 2 ? travelPhotoSources.thar.url : travelPhotoSources.jaisalmer.url;
  if (value.includes("jodhpur") || value.includes("marwar")) return travelPhotoSources.jodhpur.url;
  if (value.includes("jaipur") || value.includes("pink city")) return travelPhotoSources.jaipur.url;
  if (value.includes("udaipur") || value.includes("mewar")) return travelPhotoSources.udaipur.url;
  if (value.includes("rajasthan")) return photoPool[index % 5];
  return photoPool[index % photoPool.length];
}
