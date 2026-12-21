import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Voyages en Inde et circuits au Rajasthan | India Uncharted",
  description: "Découvrez l'Inde avec India Uncharted : circuits au Rajasthan, voyages privés, petits groupes, guides francophones et expériences locales.",
  alternates: { canonical: "https://indiauncharted.com/fr/", languages: { en: "https://indiauncharted.com/", fr: "https://indiauncharted.com/fr/" } },
  openGraph: { title: "Voyages en Inde et circuits au Rajasthan | India Uncharted", description: "Des voyages en Inde conçus avec une équipe locale. Rajasthan, circuits privés et voyages en petit groupe.", url: "https://indiauncharted.com/fr/", locale: "fr_FR", type: "website" }
};

const cards = [
  {title:"Le Rajasthan",desc:"Forts, palais, villes historiques et paysages du désert du Thar.",href:"/fr/circuit-rajasthan",img:"https://commons.wikimedia.org/wiki/Special:FilePath/Mehrangarh%20Fort%20-%20Jodhpur.jpg?width=900"},
  {title:"Jaipur",desc:"La ville rose, ses palais, ses bazars et son patrimoine royal.",href:"/fr/jaipur",img:"https://commons.wikimedia.org/wiki/Special:FilePath/Hawa%20Mahal.%20Jaipur.jpg?width=900"},
  {title:"Jaisalmer",desc:"Une cité dorée, des havelis et une nuit dans le désert.",href:"/fr/jaisalmer",img:"https://commons.wikimedia.org/wiki/Special:FilePath/Jaisalmerfort.jpg?width=900"}
];
export default function FrenchHome(){return <>
  <main>
    <section className="fr-hero"><div className="fr-hero-inner"><div className="fr-eyebrow">VOYAGES AUTHENTIQUES EN INDE</div><h1>Découvrez le Rajasthan autrement.</h1><p>Des palais majestueux aux ruelles des vieilles villes et aux dunes dorées du désert, explorez l'Inde avec une équipe locale qui connaît le pays.</p><div className="fr-actions"><Link className="fr-btn" href="/fr/circuits">Découvrir nos circuits →</Link><Link className="fr-btn fr-btn-light" href="/fr/contact">Créer mon voyage</Link></div></div></section>
    <section className="fr-section"><div className="fr-eyebrow">L'INDE, À VOTRE RYTHME</div><h2>Des voyages pensés autour de vos envies.</h2><p className="fr-lead">Choisissez un circuit privé, rejoignez un petit groupe ou demandez un itinéraire personnalisé. Nous coordonnons les services sur place et confirmons chaque prestation avant votre réservation.</p><div className="fr-card-grid">{cards.map(c=><article className="fr-card" key={c.href}><img src={c.img} alt={c.title+" en Inde"} loading="lazy"/><div className="fr-card-body"><h3>{c.title}</h3><p>{c.desc}</p><Link href={c.href}>Découvrir →</Link></div></article>)}</div></section>
    <section className="fr-section fr-section-alt"><div className="fr-eyebrow">VOYAGES EN PETIT GROUPE · 2027</div><h2>Partagez l'expérience du Rajasthan.</h2><p className="fr-lead">Nous préparons des circuits en petit groupe de 15 à 25 voyageurs, avec un itinéraire commun, une organisation locale et la possibilité de guides francophones selon les dates confirmées.</p><Link className="fr-btn" href="/fr/circuits-en-groupe">Voir les voyages en groupe →</Link></section>
    <section className="fr-section"><div className="fr-eyebrow">POURQUOI INDIA UNCHARTED</div><h2>Un partenaire local, du premier échange au retour.</h2><div className="fr-two-col"><div><h3>Une connaissance du terrain</h3><p className="fr-lead">Notre équipe en Inde coordonne les itinéraires, les hébergements, les transports et les expériences locales.</p></div><div><h3>Un voyage clair et préparé</h3><p className="fr-lead">Vous recevez un programme détaillé, les inclusions, les exclusions et un devis écrit avant toute confirmation.</p></div></div></section>
    <section className="fr-cta-band"><div><h2>Parlons de votre prochain voyage en Inde.</h2><p>Indiquez vos dates, le nombre de voyageurs et les régions qui vous intéressent.</p></div><Link className="fr-btn" href="/fr/contact">Demander un devis →</Link></section>
  </main>
</>;}
