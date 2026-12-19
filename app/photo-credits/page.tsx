import type { Metadata } from "next";
import Link from "next/link";
import SiteChrome from "../components/SiteChrome";

export const metadata: Metadata = {
  title: "Photo Credits & Image Licences | India Uncharted",
  description: "Attribution and source details for destination photographs used on India Uncharted.",
  alternates: { canonical: "https://indiauncharted.com/photo-credits" },
  robots: { index: true, follow: true },
};

const credits = [
  ["Hawa Mahal, Jaipur", "See original file page for author", "https://commons.wikimedia.org/wiki/File:Hawa_Mahal._Jaipur.jpg"],
  ["Mehrangarh Fort, Jodhpur", "Shitha Valsan", "https://commons.wikimedia.org/wiki/File:Mehrangarh_Fort_-_Jodhpur.jpg"],
  ["Jaswant Thada, Jodhpur", "Sougata Bhar", "https://commons.wikimedia.org/wiki/File:Jaswant_Thada_(Jodhpur).jpg"],
  ["Clock Tower, Sardar Market, Jodhpur", "Harshil s mehta", "https://commons.wikimedia.org/wiki/File:Clock_Tower_of_Sardar_Market,_Jodhpur.jpg"],
  ["Blue City, Jodhpur", "Patrick Barry", "https://commons.wikimedia.org/wiki/File:Jodhpur_-_the_%22blue_city%22_(5317224553).jpg"],
  ["Mandore Gardens cenotaph", "Reema Jalihal", "https://commons.wikimedia.org/wiki/File:Royal_cenotaph,_Mandore_Gardens,_Jodhpur.jpg"],
  ["Jaisalmer Fort", "Vatsalbk", "https://commons.wikimedia.org/wiki/File:Jaisalmerfort.jpg"],
  ["Thar Desert", "See original file page for author", "https://commons.wikimedia.org/wiki/File:TharDesert.jpg"],
  ["City Palace, Udaipur", "Kshitiz Sikka", "https://commons.wikimedia.org/wiki/File:City_palace_(Udaipur).jpg"],
  ["Tiger, Ranthambore", "Rana.choudhuri", "https://commons.wikimedia.org/wiki/File:A_tiger_at_Ranthambore_National_Park.jpg"],
  ["Goa beaches", "Vishalnagula", "https://commons.wikimedia.org/wiki/File:Goa_beaches.jpg"],
  ["Kerala backwaters houseboat", "heb", "https://commons.wikimedia.org/wiki/File:Kerala_backwaters_houseboat.jpg"],
  ["Shikara on Dal Lake, Kashmir", "See original file page for author", "https://commons.wikimedia.org/wiki/File:Shikara_Dal_Lake.jpg"],
  ["Pangong Lake, Ladakh", "Suriajay88", "https://commons.wikimedia.org/wiki/File:Pangong_lake,_Ladakh.jpg"],
  ["Ghats at Varanasi", "See original file page for author", "https://commons.wikimedia.org/wiki/File:View_of_the_ghats_at_Varanasi.jpg"],
  ["Ganga and Lakshman Jhula, Rishikesh", "ShashwatJain99", "https://commons.wikimedia.org/wiki/File:Ganga_at_Rishikesh.jpg"],
  ["Virupaksha Temple, Hampi", "Arun Varadarajan", "https://commons.wikimedia.org/wiki/File:Virupaksha_Temple,_Hampi.jpg"],
  ["Varkala Beach, Kerala", "Taranis-iuppiter", "https://commons.wikimedia.org/wiki/File:Varkala_beach_Kerala.jpg"],
  ["Taj Mahal, Agra", "Rayankpp", "https://commons.wikimedia.org/wiki/File:Taj_Mahal_in_Agra,India.jpg"],
  ["Golden Temple, Amritsar", "See original file page for author", "https://commons.wikimedia.org/wiki/File:Golden_Temple_(Amritsar).jpg"],
  ["Meenakshi Temple, Madurai", "Vyacheslav Argenberg", "https://commons.wikimedia.org/wiki/File:Meenakshi_Temple,_Madurai,_India.jpg"],
  ["Radhanagar Beach, Andaman", "Amey Ghule", "https://commons.wikimedia.org/wiki/File:Radhanagar_Beach,_Havelock_Island,Andaman.jpg"],
  ["Darjeeling Tea Gardens", "Royroydeb", "https://commons.wikimedia.org/wiki/File:DarjeelingTeaGardens.jpg"],
  ["Khajuraho temples", "See original file page for author", "https://commons.wikimedia.org/wiki/File:Khajuraho_temples.jpg"],
  ["Konark Sun Temple, Odisha", "C Ajay Karthikeyan", "https://commons.wikimedia.org/wiki/File:Konark_Sun_Temple_in_Odisha.jpg"],
];

export default function PhotoCreditsPage() {
  return <SiteChrome><main className="editorial-page"><nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Photo credits</span></nav><header className="editorial-hero"><div className="eyebrow">IMAGE ATTRIBUTION</div><h1>Photo credits & licences</h1><p>We use destination photographs to help travellers recognise the places featured on our website. The source file pages below identify each photographer and the applicable licence. Please consult the original page for the precise reuse terms.</p></header><section className="editorial-content"><h2>Image sources</h2><ul className="editorial-check-list">{credits.map(([place,author,url])=><li key={url}><strong>{place}</strong> — {author}. <a href={url} target="_blank" rel="noreferrer">View original image, author and licence on Wikimedia Commons ↗</a></li>)}</ul><p>Where a Creative Commons licence requires attribution, share-alike terms or a notice of changes, the original file page sets out those requirements. Images remain credited to their respective contributors.</p></section></main></SiteChrome>;
}
