import './globals.css';
import SidebarClient from '@/components/SidebarClient';
import GlassFloatingDock from '@/components/GlassFloatingDock';
import AsciiCanvasBackground from '@/components/AsciiCanvasBackground';
import VintagePreloader from '@/components/VintagePreloader';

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
        {/* Anti-FOUC synchronous preloader check: prevents flash on returning visits */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var s=sessionStorage.getItem('folio-preloader-seen');var r=window.location.search.indexOf('intro=1')!==-1||window.location.search.indexOf('replay=1')!==-1;if(s&&!r){document.documentElement.classList.add('preloader-skipped');}}catch(e){}`,
          }}
        />
      </head>
      <body>
        <a className="skip-link" href="#hero">
          Skip to primary folio content
        </a>

        {/* Living Interactive ASCII / Halftone Classical Background Canvas */}
        <AsciiCanvasBackground />

        {/* Vintage 1930s Printmaker's Gatefold Loading Ceremony */}
        <VintagePreloader />

        <div className="portfolio-app-shell">
          {/* Desktop editorial spine sidebar */}
          <SidebarClient />

          {/* Main Editorial Folio Content Column */}
          <main className="portfolio-main-content">
            {children}
          </main>
        </div>

        {/* Floating Liquid Glass Navigation Dock */}
        <GlassFloatingDock />
      </body>
    </html>
  );
}
