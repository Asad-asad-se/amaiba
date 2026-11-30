import Script from 'next/script'
import './globals.css'
import '@fontsource/cormorant-garamond/400.css'
import '@fontsource/cormorant-garamond/500.css'
import '@fontsource/cormorant-garamond/600.css'
import '@fontsource/cormorant-garamond/400-italic.css'
import '@fontsource/cormorant-garamond/500-italic.css'
import '@fontsource/hanken-grotesk/400.css'
import '@fontsource/hanken-grotesk/500.css'
import '@fontsource/hanken-grotesk/600.css'
import Providers from '@/components/Providers'
import JsonLd from '@/components/JsonLd'
import { getSettings } from '@/lib/data'
import { SITE_URL } from '@/lib/config'

export const revalidate = 60

const TITLE = "Amaiba Collection | Best Women's Suits in Punjab & Pakistan, 2 & 3 Piece, Lawn, Khaddar"
const DESC = "Shop the best women's 2 piece and 3 piece suits in Punjab and Pakistan. Lawn, khaddar, winter, cotton, embroidered, party wear and bridal suits. Cash on delivery in Lahore, Rawalpindi, Islamabad, Faisalabad, Multan and all Punjab."

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: '%s | Amaiba Collection' },
  description: DESC,
  applicationName: 'Amaiba Collection',
  keywords: ['best clothes in Punjab', 'women suits Pakistan', 'lawn suits Pakistan', 'khaddar suits online', 'winter suits for women', '2 piece suits', '3 piece suits', 'embroidered suits', 'bridal suits', 'party wear suits', 'cotton suits', 'cash on delivery clothes Pakistan', 'online clothes shopping Pakistan', 'Amaiba Collection'],
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: 'Amaiba Collection', title: TITLE, description: DESC, url: SITE_URL, locale: 'en_PK', images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Amaiba Collection' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: ['/og.jpg'] },
  robots: { index: true, follow: true },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
}

export const viewport = { themeColor: '#6B1A2E' }

export default async function RootLayout({ children }) {
  const settings = await getSettings()
  const ga = process.env.NEXT_PUBLIC_GA_ID
  const px = process.env.NEXT_PUBLIC_META_PIXEL_ID

  const org = {
    '@context': 'https://schema.org', '@type': 'Organization', name: 'Amaiba Collection', url: SITE_URL,
    logo: `${SITE_URL}/logo.png`, email: settings.email,
    sameAs: [settings.instagram, settings.facebook].filter(Boolean),
    areaServed: { '@type': 'Country', name: 'Pakistan' },
    contactPoint: [{ '@type': 'ContactPoint', telephone: '+' + String(settings.whatsapp).replace(/\D/g, ''), contactType: 'customer service', areaServed: 'PK', availableLanguage: ['English', 'Urdu'] }],
  }
  const site = {
    '@context': 'https://schema.org', '@type': 'WebSite', name: 'Amaiba Collection', url: SITE_URL,
    potentialAction: { '@type': 'SearchAction', target: `${SITE_URL}/shop?q={search_term_string}`, 'query-input': 'required name=search_term_string' },
  }

  return (
    <html lang="en">
      <body>
        <JsonLd data={org} />
        <JsonLd data={site} />
        <Providers settings={settings}>
          {children}
        </Providers>
        {ga && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}');`}</Script>
          </>
        )}
        {px && (
          <Script id="fbq" strategy="afterInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${px}');fbq('track','PageView');`}</Script>
        )}
      </body>
    </html>
  )
}
