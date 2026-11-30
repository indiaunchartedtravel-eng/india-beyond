import Link from 'next/link';

export default function MarketplaceHeader() {
  return (
    <header className="ib-market-header">
      <Link href="/" className="ib-market-brand" aria-label="India Beyond home">
        INDIA <span>BEYOND</span>
        <small>TRAVEL · WELLNESS · EXPERIENCES</small>
      </Link>
      <nav aria-label="Main navigation">
        <Link href="/experiences">Tours & experiences</Link>
        <Link href="/destinations">Destinations</Link>
        <Link href="/wellness">Yoga & wellness</Link>
        <Link href="/wellness/india">Retreat directory</Link>
        <Link href="/group-departures">Group departures</Link>
        <Link href="/wellness/host-a-retreat">Host a retreat</Link>
        <Link href="/blog">Journal</Link>
      </nav>
      <Link className="ib-market-cta" href="/#enquiry">Enquire now</Link>
    </header>
  );
}
