import Link from 'next/link';
import type { Metadata } from 'next';
import EnquiryForm from './EnquiryForm';

export const metadata: Metadata = {
  title: { absolute: 'Wellness Retreat Enquiry | India Beyond Wellness' },
  description: 'Tell India Beyond about your preferred wellness destination, retreat centre, dates and requirements. Send an enquiry before making a booking.',
  alternates: { canonical: '/wellness/enquire' },
  openGraph: {
    title: 'Wellness Retreat Enquiry | India Beyond Wellness',
    description: 'Share your wellness retreat requirements with India Beyond.',
    url: '/wellness/enquire',
    type: 'website',
    siteName: 'India Beyond',
  },
  robots: { index: false, follow: true },
};

type WellnessEnquiryPageProps = {
  searchParams: Promise<{ destination?: string; centre?: string }>;
};

export default async function WellnessEnquiryPage({ searchParams }: WellnessEnquiryPageProps) {
  const { destination = '', centre = '' } = await searchParams;
  return (
    <main className='wellness-detail'>
      <header className='wellness-header'>
        <Link href='/wellness' className='wellness-brand'>INDIA BEYOND <span>WELLNESS</span></Link>
        <Link href='/wellness/india'>All destinations</Link>
      </header>
      <section className='wellness-section' style={{ maxWidth: 900, margin: '50px auto' }}>
        <Link href='/wellness/india' className='wellness-detail-back'>← Back to retreat discovery</Link>
        <span className='wellness-overline'>INDIA BEYOND · WELLNESS ENQUIRY</span>
        <h1>Tell us what kind of retreat you’re looking for.</h1>
        <p>Destination: {destination || 'India'}{centre ? ' · Centre: ' + centre : ''}. This form is an enquiry only, not a reservation.</p>
        <EnquiryForm destination={destination} centre={centre} />
      </section>
    </main>
  );
}
