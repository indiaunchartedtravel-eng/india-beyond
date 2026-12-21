import type { Metadata } from "next";
import Link from "next/link";
import FrenchEnquiryForm from "./enquiry-form";

export const metadata: Metadata = {
  title: "Contact et devis de voyage en Inde | India Uncharted",
  description: "Contactez India Uncharted pour un circuit au Rajasthan, un voyage privé ou un séjour en petit groupe en Inde. Demandez un devis personnalisé.",
  alternates: { canonical: "https://indiauncharted.com/fr/contact" },
};

export default function Contact() {
  const msg = encodeURIComponent("Bonjour India Uncharted, je souhaite recevoir des informations sur un voyage en Inde. Voici mon projet :");
  return <>
    <header className="fr-page-hero">
      <div className="fr-eyebrow">PARLONS DE VOTRE VOYAGE</div>
      <h1>Préparons votre voyage en Inde.</h1>
      <p>Partagez vos dates, le nombre de voyageurs, votre budget indicatif et les destinations qui vous intéressent. Notre équipe vous répondra avec les prochaines étapes.</p>
    </header>
    <main className="fr-content">
      <div className="fr-two-col">
        <section>
          <h2>Pour préparer votre demande</h2>
          <ul>
            <li>Dates ou période de voyage souhaitée.</li>
            <li>Nombre de voyageurs et répartition des chambres.</li>
            <li>Destinations et expériences recherchées.</li>
            <li>Catégorie d'hébergement souhaitée.</li>
            <li>Besoin éventuel d'un guide francophone.</li>
          </ul>
          <p>Nous préparons une proposition détaillée après avoir vérifié les disponibilités et les prestations auprès de nos partenaires.</p>
          <p><Link href="#formulaire-devis">Remplir le formulaire de devis ↓</Link></p>
        </section>
        <aside className="fr-contact-card">
          <h2>Contact direct</h2>
          <p>Vous pouvez aussi nous écrire directement sur WhatsApp ou par e-mail.</p>
          <p><b>WhatsApp :</b> +91 80059 67178</p>
          <p><b>E-mail :</b> indiaunchartedtravel@gmail.com</p>
          <p><Link className="fr-btn fr-btn-light" href={"https://wa.me/918005967178?text=" + msg}>Écrire sur WhatsApp →</Link></p>
          <p><a href="mailto:indiaunchartedtravel@gmail.com?subject=Demande%20de%20voyage%20en%20Inde">Envoyer un e-mail</a></p>
        </aside>
      </div>
      <FrenchEnquiryForm />
    </main>
  </>;
}
