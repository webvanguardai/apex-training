import type { Metadata } from 'next'
import Script from 'next/script'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://apex-training.vercel.app'),
  title: 'APEX Training — Elite Personal Trainer Dubai | Alex Carter',
  description: 'Dubai\'s premier personal trainer. Alex Carter — certified NASM, 10+ years, 500+ clients transformed. Elite 1-on-1 training at Dubai Marina, JBR & Downtown. Book your free session today.',
  keywords: [
    'personal trainer Dubai',
    'fitness coach Dubai Marina',
    'PT Dubai',
    'personal training Dubai Marina',
    'personal trainer JBR',
    'fitness coach downtown Dubai',
    'NASM certified trainer Dubai',
    'weight loss trainer Dubai',
    'elite personal training Dubai',
    'online fitness coach Dubai',
    'nutrition coach Dubai',
    'transformation trainer Dubai',
  ].join(', '),
  authors: [{ name: 'Alex Carter', url: 'https://apex-training.vercel.app' }],
  creator: 'APEX Training',
  publisher: 'APEX Training',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://apex-training.vercel.app',
  },
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    url: 'https://apex-training.vercel.app',
    title: 'APEX Training — Elite Personal Trainer Dubai',
    description: 'Dubai\'s premier personal training experience. 500+ clients transformed. Book your free session with Alex Carter.',
    siteName: 'APEX Training',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'APEX Training — Elite Personal Trainer Dubai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'APEX Training — Elite Personal Trainer Dubai',
    description: 'Dubai\'s premier personal training experience. 500+ clients transformed. Book your free session with Alex Carter.',
    images: ['https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80'],
    creator: '@apextrainingdxb',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LocalBusiness',
      '@id': 'https://apex-training.vercel.app/#business',
      name: 'APEX Training',
      description: 'Elite personal training in Dubai Marina, JBR & Downtown Dubai',
      url: 'https://apex-training.vercel.app',
      telephone: '+971500000000',
      email: 'alex@apextrainingdxb.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Dubai Marina',
        addressLocality: 'Dubai',
        addressCountry: 'AE',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: '25.0760',
        longitude: '55.1302',
      },
      openingHours: 'Mo-Sa 06:00-21:00',
      priceRange: 'AED 300–900/session',
      hasMap: 'https://maps.google.com/?q=Dubai+Marina',
      sameAs: [
        'https://www.instagram.com/apextrainingdxb',
      ],
    },
    {
      '@type': 'Person',
      '@id': 'https://apex-training.vercel.app/#alex-carter',
      name: 'Alex Carter',
      jobTitle: 'Elite Personal Trainer & Fitness Coach',
      description: 'NASM-certified personal trainer with 10+ years of experience. Former competitive athlete. Specialises in body transformation, strength & conditioning, and nutrition for high-performance clients in Dubai.',
      url: 'https://apex-training.vercel.app',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
      worksFor: {
        '@id': 'https://apex-training.vercel.app/#business',
      },
      hasCredential: [
        {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'certification',
          name: 'NASM Certified Personal Trainer',
        },
        {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'certification',
          name: 'Precision Nutrition Level 1',
        },
      ],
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
      <body className="bg-[#0A0A0A] text-[#F8F8F8] font-body antialiased">
        {children}
        {/* GA4 */}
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
