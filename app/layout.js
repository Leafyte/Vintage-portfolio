import './globals.css';
import localFont from 'next/font/local';
import SidebarClient from '@/components/SidebarClient';
import MobileNav from '@/components/MobileNav';
import AsciiCanvasBackground from '@/components/AsciiCanvasBackground';
import VintagePreloader from '@/components/VintagePreloader';
import Ribbons from '@/components/Ribbons';

const metalMania = localFont({
  src: '../public/Metal_Mania/MetalMania-Regular.ttf',
  weight: '400',
  style: 'normal',
  variable: '--font-metal-mania',
  display: 'swap',
});

const tradeWinds = localFont({
  src: '../public/Trade_Winds/TradeWinds-Regular.ttf',
  weight: '400',
  style: 'normal',
  variable: '--font-trade-winds',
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
    <html lang="en" data-theme="light" className={`${metalMania.variable} ${tradeWinds.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Anti-FOUC synchronous preloader check: prevents flash on returning visits */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var s=sessionStorage.getItem('folio-preloader-seen');var r=window.location.search.indexOf('intro=1')!==-1||window.location.search.indexOf('replay=1')!==-1;if(s&&!r){document.documentElement.classList.add('preloader-skipped');}else{document.documentElement.dataset.preloader='active';}}catch(e){}`,
          }}
        />
      </head>
      <body>
        {/* SVG Filter for Organic Hand-Torn Ragged Paper Edges */}
        <svg
          aria-hidden="true"
          width="0"
          height="0"
          style={{ position: 'absolute', width: 0, height: 0, pointerEvents: 'none' }}
        >
          <defs>
            <filter id="ragged-paper-edge" x="-5%" y="-5%" width="110%" height="110%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.032"
                numOctaves="4"
                seed="7"
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale="8"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>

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

        {/* Interactive Ribbons Cursor Animation Overlay */}
        <div
          aria-hidden="true"
          style={{
            position: 'fixed',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 60,
            overflow: 'hidden',
          }}
        >
          <Ribbons
            colors={['#286F70', '#DFCEB0', '#B95B37']}
            thickness={15}
            length={1.6}
            spread={10}
            stiffness={0.7}
            bounce={0.4}
          />
        </div>
      </body>
    </html>
  );
}
