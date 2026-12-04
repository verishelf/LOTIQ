import type { Metadata } from 'next';
import './globals.css';
import { siteName, siteUrl, defaultDescription } from '../lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'LOTIQ — Dealership Operations Intelligence', template: '%s | LOTIQ' },
  description: defaultDescription,
  applicationName: siteName,
  alternates: { canonical: siteUrl },
  openGraph: { type: 'website', siteName, url: siteUrl, title: 'LOTIQ — Dealership Operations Intelligence', description: defaultDescription, locale: 'en_US' },
  twitter: { card: 'summary', title: 'LOTIQ — Dealership Operations Intelligence', description: defaultDescription },
  robots: { index: true, follow: true },
};

export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en">
    <head>
      <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-P8ZDLSCQ"></script>
      <script dangerouslySetInnerHTML={{__html:"window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());"}} />
    </head>
    <body>{children}</body>
  </html>;
}
