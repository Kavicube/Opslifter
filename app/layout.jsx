// The frame around every page: <html>, fonts (self-hosted and preloaded by next/font),
// header, footer, demo pop-up, mobile CTA bar, analytics and structured data for search engines.
import './globals.css';
import localFont from 'next/font/local';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import DemoModal from '@/components/DemoModal';
import MobileCta from '@/components/MobileCta';
import Analytics from '@/components/Analytics';
import CookieConsent from '@/components/CookieConsent';
import { site, featuredVideo } from '@/lib/content';

// Fonts ship with the site (app/fonts, SIL Open Font License) and are preloaded.
const inter = localFont({ src: './fonts/inter-latin-var.woff2', weight: '100 900', variable: '--font-body', display: 'swap' });
const sora = localFont({ src: [{ path: './fonts/sora-latin-700-normal.woff2', weight: '700' }, { path: './fonts/sora-latin-800-normal.woff2', weight: '800' }], variable: '--font-head', display: 'swap' });

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — AI assistant for ServiceNow ITSM`, template: `%s — ${site.name}` },
  description: site.description,
  icons: { icon: '/brand/favicon-64.png', apple: '/brand/apple-touch-icon.png' },
  openGraph: { siteName: `${site.name} by ${site.company}`, type: 'website', images: [{ url: featuredVideo.poster, width: 1920, height: 1080, alt: 'OpsLifter end-to-end demo' }] },
  twitter: { card: 'summary_large_image' },
};
// Dark theme: browser UI colour = --bg, and form controls / scrollbars render dark (<meta name="color-scheme" content="dark">).
export const viewport = { themeColor: '#0A0F24', colorScheme: 'dark' };

const jsonLd = [
  { '@context': 'https://schema.org', '@type': 'Organization', name: site.company, url: site.companyUrl, sameAs: [site.linkedin], email: site.contactEmail },
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: site.name, url: site.url, applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web (ServiceNow)', description: site.description, publisher: { '@type': 'Organization', name: site.company },
    offers: [{ '@type': 'Offer', name: 'Cloud setup (one-time)', price: '75000', priceCurrency: 'USD' }, { '@type': 'Offer', name: 'On-prem setup (one-time)', price: '95000', priceCurrency: 'USD' }] },
];

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Apply the saved light/dark choice before the page paints (no flash). Dark is the default. */}
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('theme')==='light')document.documentElement.dataset.theme='light'}catch(e){}" }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileCta />
        <DemoModal />
        <Analytics />
        <CookieConsent />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
