import type { Metadata } from 'next'
import Script from 'next/script'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://apex-training.vercel.app'),
  title: 'APEX Training — Elite Performance Coaching, Dubai',
  description: 'Your body is the project. Results are the deadline. Elite personal training in Dubai with Alex Carter — ex-professional athlete, NASM certified, 10 years.',
  keywords: [
    'personal trainer Dubai',
    'elite fitness coach Dubai',
    'PT Dubai Marina',
    'performance coaching Dubai',
    'NASM certified trainer Dubai',
    'body transformation Dubai',
    'online fitness coach',
    'nutrition coaching Dubai',
  ].join(', '),
  authors: [{ name: 'Alex Carter', url: 'https://apex-training.vercel.app' }],
  creator: 'APEX Training',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://apex-training.vercel.app',
  },
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    url: 'https://apex-training.vercel.app',
    title: 'APEX Training — Elite Performance Coaching, Dubai',
    description: 'Your body is the project. Results are the deadline.',
    siteName: 'APEX Training',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'APEX Training — Elite Performance Coaching Dubai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'APEX Training — Elite Performance Coaching, Dubai',
    description: 'Your body is the project. Results are the deadline.',
    images: ['https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80'],
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LocalBusiness',
      '@id': 'https://apex-training.vercel.app/#business',
      name: 'APEX Training',
      description: 'Elite performance coaching in Dubai',
      url: 'https://apex-training.vercel.app',
      telephone: '+971500000000',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Dubai Marina',
        addressLocality: 'Dubai',
        addressCountry: 'AE',
      },
    },
    {
      '@type': 'Person',
      '@id': 'https://apex-training.vercel.app/#alex-carter',
      name: 'Alex Carter',
      jobTitle: 'Elite Performance Coach',
      worksFor: { '@id': 'https://apex-training.vercel.app/#business' },
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-PLACEHOLDER"
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-PLACEHOLDER');
          `}
        </Script>
      </body>
    </html>
  )
}
