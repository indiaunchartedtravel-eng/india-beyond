'use client';

import { FormEvent, useState } from "react";

export default function FrenchEnquiryForm() {
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setMessage("");
    setError(false);
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Votre demande n'a pas pu être envoyée. Veuillez réessayer.");
      form.reset();
      setMessage("Merci ! Votre demande a bien été envoyée. Notre équipe vous répondra dès que possible.");
    } catch (e) {
      setError(true);
      setMessage(e instanceof Error ? e.message : "Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="fr-form-card" id="formulaire-devis">
      <div className="fr-eyebrow">DEMANDE DE DEVIS</div>
      <h2>Parlez-nous de votre projet.</h2>
      <p>Les champs marqués d'un astérisque sont obligatoires. Vos informations servent uniquement à traiter votre demande.</p>
      <form className="fr-enquiry-form" onSubmit={submit}>
        <label>Nom complet *<input name="name" required maxLength={120} autoComplete="name" /></label>
        <label>E-mail<input name="email" type="email" maxLength={180} autoComplete="email" /></label>
        <label>Téléphone / WhatsApp<input name="phone" type="tel" maxLength={40} autoComplete="tel" /></label>
        <label>Pays de résidence<input name="country" maxLength={100} autoComplete="country-name" /></label>
        <label>Destination souhaitée<input name="destination" defaultValue="Rajasthan" maxLength={180} /></label>
        <label>Nombre de voyageurs<input name="travellers" inputMode="numeric" maxLength={20} placeholder="Ex. 18 adultes" /></label>
        <label>Date d'arrivée<input name="date" type="date" /></label>
        <label>Date de départ<input name="departure" type="date" /></label>
        <label>Budget indicatif par personne<input name="budget" maxLength={80} placeholder="Facultatif" /></label>
        <label>Type de voyage<input name="interests" maxLength={500} defaultValue="Circuit Rajasthan / voyage en groupe" /></label>
        <label className="fr-form-full">Votre message<textarea name="message" rows={5} maxLength={3000} placeholder="Parlez-nous de vos envies, du rythme souhaité et des services importants pour votre groupe." /></label>
        <label className="fr-honeypot" aria-hidden="true">Site web<input name="website" tabIndex={-1} autoComplete="off" /></label>
        <div className="fr-form-full">
          <button className="fr-btn" type="submit" disabled={submitting}>{submitting ? "Envoi en cours…" : "Envoyer ma demande →"}</button>
          {message && <p className={error ? "fr-form-message is-error" : "fr-form-message"} role="status">{message}</p>}
          <small>En envoyant ce formulaire, vous acceptez que India Uncharted utilise ces informations pour répondre à votre demande.</small>
        </div>
      </form>
    </section>
  );
}
