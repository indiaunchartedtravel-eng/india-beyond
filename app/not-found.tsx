import Link from "next/link";
import SiteChrome from "./components/SiteChrome";

export default function NotFound() {
  return (
    <SiteChrome>
      <main className="editorial-page" style={{ minHeight: "65vh", display: "grid", placeItems: "center", padding: "90px 24px" }}>
        <section style={{ maxWidth: 680, textAlign: "center" }}>
          <div className="eyebrow dark" style={{ justifyContent: "center" }}>INDIA UNCHARTED · PAGE NOT FOUND</div>
          <p style={{ fontFamily: "Georgia, serif", fontSize: "clamp(76px, 14vw, 132px)", lineHeight: 1, margin: "22px 0", color: "#244c43" }}>404</p>
          <h1 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(30px, 5vw, 48px)", fontWeight: 500, lineHeight: 1.15, margin: "0 0 16px" }}>This is not the India you were looking for.</h1>
          <p style={{ color: "#667571", fontSize: 15, lineHeight: 1.8, margin: "0 auto 28px", maxWidth: 520 }}>The page may have moved or the address may be incorrect. Let’s get you back to exploring India.</p>
          <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
            <Link href="/" className="search-btn">Return to homepage</Link>
            <Link href="/destinations" className="outline-btn">Explore destinations</Link>
            <Link href="/contact" className="outline-btn">Plan a trip</Link>
          </div>
        </section>
      </main>
    </SiteChrome>
  );
}
