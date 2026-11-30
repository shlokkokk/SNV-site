import type { Metadata, Viewport } from 'next'
import AdmissionsTab from '@/components/admissions/AdmissionsTab'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://shreenarayanvidhyalay.com'),
  title: 'Shree Narayan Vidhyalay — Best English Medium School in Vadodara | Admissions 2027–28',
  description:
    'Ranked among the premier English-medium schools in Vadodara. Shree Narayan Vidhyalay offers Nursery to Std 12 (Science, Commerce & Arts) with personal attention (max 20–25 students/class), complete learning in school hours without extra tuition, and SNET 100% merit scholarship. Admissions open for AY 2027–28 from 1st December 2026.',
  keywords: [
    'best school in Vadodara',
    'top English medium school Vadodara',
    'Shree Narayan Vidhyalay',
    'Shree Narayan Vidyalaya',
    'school Waghodia Road Vadodara',
    'school near Gurukul Char Rasta',
    'Waghodia Dabhoi Ring Road school',
    'CBSE school Vadodara',
    'best primary school Vadodara',
    'school without tuition Vadodara',
    'SNET scholarship 2027',
    'SNET entrance exam',
    'admissions open 2027-28 Vadodara',
    'Science Commerce Arts school Vadodara',
    'JEE NEET preparation school Vadodara',
    'Early Bird discount school admission',
  ],
  alternates: {
    canonical: '/',
  },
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
  openGraph: {
    title: 'Shree Narayan Vidhyalay — Best English Medium School in Vadodara | Admissions 2027–28',
    description:
      'Premier English-medium education with personal attention (max 20–25 students/class). Complete learning within school hours — no extra tuition needed. Admissions open from 1st December 2026.',
    url: '/',
    siteName: 'Shree Narayan Vidhyalay',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Shree Narayan Vidhyalay Vadodara — Admissions Open AY 2027–28',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shree Narayan Vidhyalay — Best English Medium School in Vadodara | Admissions 2027–28',
    description:
      'Nursery to Std 12 · English Medium · Vadodara. Personal attention, max 20–25 per class, no extra tuition. Admissions Open 1st December 2026.',
    images: ['/og-image.png'],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0E0E0E',
}

// Comprehensive Knowledge Graph for Google, Bing, and AI Search Engines (ChatGPT, Perplexity, Gemini)
const structuredDataGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['School', 'EducationalOrganization'],
      '@id': 'https://shreenarayanvidhyalay.com/#school',
      name: 'Shree Narayan Vidhyalay',
      alternateName: [
        'Shree Narayan Vidyalaya',
        'SNV Vadodara',
        'SNV School',
        'Shri Narayan Vidyalaya',
      ],
      url: 'https://shreenarayanvidhyalay.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://shreenarayanvidhyalay.com/snv_logo_transparent.png',
        caption: 'Shree Narayan Vidhyalay Official Crest',
      },
      image: 'https://shreenarayanvidhyalay.com/og-image.png',
      telephone: '+919537575959',
      priceRange: '₹₹',
      foundingDate: '1975',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Near Gurukul Char Rasta, Waghodia-Dabhoi Ring Road',
        addressLocality: 'Vadodara',
        addressRegion: 'Gujarat',
        postalCode: '390025',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 22.2858,
        longitude: 73.2384,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '07:30',
          closes: '17:30',
        },
      ],
      sameAs: ['https://instagram.com/shreenarayan.vidhyalay'],
      description:
        'Shree Narayan Vidhyalay is a premier English-medium school in Vadodara, Gujarat, offering comprehensive education from Nursery to Std 12 (Science, Commerce, Arts). Known for its strict cap of 20–25 students per class, complete learning within school hours without extra tuition, and the SNET 100% merit scholarship.',
      knowsAbout: [
        'English Medium CBSE Pattern Education',
        'Holistic Child Development',
        'Personal Attention Mentorship',
        'JEE and NEET Integrated Guidance',
        'Activity-Based Pre-Primary Learning',
        'Two-Session Concept Mastery',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Academic Admissions AY 2027–28',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Course',
              name: 'Pre-Primary & Primary (Nursery to Std 5)',
              description: 'Story-led immersion, early literacy & numeracy, Early Bird Discount valid till 31st December 2026.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Course',
              name: 'Middle School (Std 6 to 8)',
              description: 'Two-session daily concept mastery architecture, eliminating after-school tuition burdens.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Course',
              name: 'SNET 2027 Entrance Scholarship Test',
              description: 'Merit scholarship examination held on 3rd January 2027 with up to 100% fee concession.',
            },
          },
        ],
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://shreenarayanvidhyalay.com/#website',
      url: 'https://shreenarayanvidhyalay.com',
      name: 'Shree Narayan Vidhyalay',
      publisher: {
        '@id': 'https://shreenarayanvidhyalay.com/#school',
      },
      inLanguage: 'en-IN',
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Knowledge Graph JSON-LD for Search Engines & AI Models */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredDataGraph) }}
        />
      </head>
      <body suppressHydrationWarning>
        <div className="grain" aria-hidden="true" />
        {children}
        <AdmissionsTab />
      </body>
    </html>
  )
}
