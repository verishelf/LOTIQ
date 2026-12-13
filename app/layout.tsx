import type { Metadata } from 'next';
import './globals.css';
import { siteName, siteUrl, defaultDescription, shareImageUrl } from '../lib/seo';
import MarketingAnalytics from '../components/MarketingAnalytics';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'LOTIQ — Dealership Operations Intelligence', template: '%s | LOTIQ' },
  description: defaultDescription,
  applicationName: siteName,
  alternates: { canonical: siteUrl },
  openGraph: { type: 'website', siteName, url: siteUrl, title: 'LOTIQ — Dealership Operations Intelligence', description: defaultDescription, locale: 'en_US', images: [{ url: shareImageUrl, width: 1200, height: 630, alt: 'LOTIQ dealership operations field guides' }] },
  twitter: { card: 'summary_large_image', title: 'LOTIQ — Dealership Operations Intelligence', description: defaultDescription, images: [shareImageUrl] },
  robots: { index: true, follow: true },
};

export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en">
    <head>
      <link rel="alternate" type="text/plain" href="/llms.txt" title="LOTIQ AI-readable site brief" />
      <script dangerouslySetInnerHTML={{__html:"(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer', 'GTM-P8ZDLSCQ');function gtag(){window.dataLayer.push(arguments);}gtag('js',new Date());"}} />
    </head>
    <body>{children}<MarketingAnalytics/></body>
  </html>;
}
