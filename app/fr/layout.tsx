import type { Metadata } from "next";
import Link from "next/link";
import { Compass } from "lucide-react";
import "./fr.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://indiauncharted.com"),
  robots: { index: true, follow: true },
};

const nav = [
  ["Destinations", "/fr/destinations"],
  ["Circuits", "/fr/circuits"],
  ["Circuits en groupe", "/fr/circuits-en-groupe"],
  ["À propos", "/fr/a-propos"],
  ["Contact", "/fr/contact"],
];

export default function FrenchLayout({ children }: { children: React.ReactNode }) {
  return <div lang="fr" className="fr-site">
    <header className="fr-header">
      <Link href="/fr" className="fr-brand"><span className="fr-brand-mark"><Compass size={22}/></span><span>INDIA UNCHARTED<small>VOYAGER AUTREMENT</small></span></Link>
      <nav className="fr-nav" aria-label="Navigation principale">{nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>
      <div className="fr-header-actions"><Link className="fr-lang" href="/">EN</Link><Link className="fr-header-cta" href="/fr/contact">Parlons de votre voyage</Link></div>
    </header>
    {children}
    <footer className="fr-footer">
      <div className="fr-footer-grid">
        <div><Link href="/fr" className="fr-brand fr-brand-light"><span className="fr-brand-mark"><Compass size={22}/></span><span>INDIA UNCHARTED<small>VOYAGER AUTREMENT</small></span></Link><p>Votre partenaire local en Inde pour des voyages privés, des circuits culturels et des séjours en petit groupe.</p></div>
        <div><b>Découvrir</b><Link href="/fr/destinations">Destinations</Link><Link href="/fr/circuits">Circuits en Inde</Link><Link href="/fr/circuits-en-groupe">Voyages en groupe</Link></div>
        <div><b>Nos destinations</b><Link href="/fr/jaipur">Jaipur</Link><Link href="/fr/jodhpur">Jodhpur</Link><Link href="/fr/jaisalmer">Jaisalmer</Link><Link href="/fr/udaipur">Udaipur</Link></div>
        <div><b>India Uncharted</b><Link href="/fr/a-propos">Qui sommes-nous ?</Link><Link href="/fr/contact">Contact</Link><Link href="/">Site en anglais</Link></div>
      </div>
      <div className="fr-footer-bottom">© {new Date().getFullYear()} India Uncharted · Inde · Les prestations et tarifs sont confirmés sur devis.</div>
    </footer>
  </div>;
}
