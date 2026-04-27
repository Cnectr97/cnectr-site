import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://cnectrservices.com'),
  title: 'CNECTR SERVICES | Elevated Home Services in Orange County & Los Angeles',
  description:
    'Premium handyman and renovation management for high-end homes across Orange County and Los Angeles. Concierge-level craftsmanship, clean communication, and predictable delivery.',
  openGraph: {
    title: 'CNECTR SERVICES',
    description:
      'Elevated home services for discerning homeowners in Orange County & Los Angeles.',
    url: 'https://cnectrservices.com',
    siteName: 'CNECTR SERVICES',
    type: 'website',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
