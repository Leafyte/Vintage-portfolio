import './globals.css';
import localFont from 'next/font/local';
import SidebarClient from '@/components/SidebarClient';
import MobileNav from '@/components/MobileNav';
import AsciiCanvasBackground from '@/components/AsciiCanvasBackground';
import VintagePreloader from '@/components/VintagePreloader';

const felipa = localFont({
  src: '../Felipa/Felipa-Regular.ttf',
  weight: '400',
  style: 'normal',
  variable: '--font-felipa',
  display: 'swap',
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#E9DCC3',
};

export const metadata = {
  title: 'Karthik M — Portfolio | Computer Science, Edge AI & Systems',
  description:
    'Portfolio of Karthik M, Computer Science Engineer building offline Edge AI architectures, ML pipelines, and reliable backend software.',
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
    <html lang="en" data-theme="light" className={felipa.variable}>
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
          Skip to main content
        </a>

        {/* Vivid Mosaic Interactive Background Canvas */}
        <AsciiCanvasBackground />

        {/* Fast Plain-English Preloader */}
        <VintagePreloader />

        <div className="portfolio-app-shell">
          {/* Desktop Sidebar Navigation */}
          <SidebarClient />

          {/* Main Content Column */}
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
