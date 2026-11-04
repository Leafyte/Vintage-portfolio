import './globals.css';
import SidebarClient from '@/components/SidebarClient';
import MobileNav from '@/components/MobileNav';
import AsciiCanvasBackground from '@/components/AsciiCanvasBackground';
import InteractiveStamper from '@/components/InteractiveStamper';

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#E9DCC3',
};

export const metadata = {
  title: 'Karthik M — Vintage Illustrated Editorial Portfolio & Research Folio',
  description:
    'An illustrated engineering folio and research journal of Karthik M. Exploring offline AI architectures, resource-constrained edge computing, and disciplined software craftsmanship.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png',    type: 'image/png', sizes: '256x256' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <a className="skip-link" href="#hero">
          Skip to primary folio content
        </a>

        {/* Living Interactive ASCII / Halftone Classical Background Canvas */}
        <AsciiCanvasBackground />

        {/* Interactive Archival Seal & Ink Stamper Tool */}
        <InteractiveStamper />

        <div className="portfolio-app-shell">
          {/* Desktop editorial spine sidebar */}
          <SidebarClient />

          {/* Main Editorial Folio Content Column */}
          <main className="portfolio-main-content">
            {children}
          </main>
        </div>

        {/* Mobile bottom pocket ledger nav */}
        <MobileNav />
      </body>
    </html>
  );
}
