import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'India Beyond | Discover India Beyond the Ordinary',
  description: 'Discover extraordinary multi-day tours, private journeys and local experiences across India.',
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
