import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, DM_Sans, Space_Mono } from 'next/font/google'
import AdmissionsTab from '@/components/admissions/AdmissionsTab'
import './globals.css'

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://shreenarayanvidhyalay.com'),
  title: 'Shree Narayan Vidhyalay — Best English Medium School in Vadodara | Admissions 2027–28',
  description:
    'Ranked among the premier English-medium schools in Vadodara. Shree Narayan Vidhyalay offers Nursery to Std 12 (Science, Commerce & Arts) with personal attention (max 20–25 students/class), complete learning in school hours without extra tuition, and SNET 100% merit scholarship. Admissions open for AY 2027–28 from 1st December 2026.',
  keywords: [
    // Top Ranked Search Terms (Google / Bing / AI Queries)
    'best school in Vadodara',
    'top 10 schools in Vadodara',
    'best English medium school in Vadodara',
    'top English medium school Vadodara',
    'best CBSE school in Vadodara',
    'CBSE school Waghodia Road',
    'best school in Baroda',
    'top schools in Baroda',

    // Brand Names & Common Misspellings
    'Shree Narayan Vidhyalay',
    'Shree Narayan Vidyalaya',
    'Shree Narayan Vidhyalay Vadodara',
    'Shree Narayan Vidyalaya Vadodara',
    'Shri Narayan Vidhyalay',
    'Shri Narayan Vidyalaya',
    'SNV Vadodara',
    'SNV School Vadodara',
    'SNV Waghodia Road',
    'Narayan Vidhyalay Vadodara',
    'Narayan Vidyalaya',
    'Shree Narayan Vidhyalay admissions',

    // Specific Localities & Landmark Search Intents
    'school Waghodia Road Vadodara',
    'school near Gurukul Char Rasta',
    'school near Waghodia Dabhoi Ring Road',
    'schools in Waghodia Road Vadodara',
    'schools near Dabhoi Road Vadodara',
    'schools near Kendranagar Vadodara',
    'schools near Ajwa Road Vadodara',
    'schools near Sayajigunj Vadodara',
    'schools near Manjalpur Vadodara',
    'schools near Tarsali Vadodara',
    'schools near Soma Talav Vadodara',
    'schools in East Vadodara',

    // Grade-Wise Admissions Search Terms
    'school admissions open 2027-28 Vadodara',
    'school admission 2027-28 Baroda',
    'nursery school admission in Vadodara',
    'best pre primary school in Vadodara',
    'kindergarten school admission Vadodara',
    'junior KG senior KG admission Vadodara',
    'primary school admission Vadodara',
    'Std 1 to 5 school admission Vadodara',
    'middle school admission Std 6 to 8 Vadodara',
    'secondary school Std 9 and 10 Vadodara',
    '11th 12th Science school in Vadodara',
    '11th 12th Commerce school in Vadodara',
    '11th 12th Arts school in Vadodara',
    'higher secondary school Vadodara',

    // Core Differentiators & Parent Pain-Point Queries
    'school without tuition in Vadodara',
    'no extra tuition needed school',
    'school with personal attention Vadodara',
    'small class size school Vadodara',
    '20 to 25 students per class school',
    'two session school system Vadodara',
    'school with doubt solving classes Vadodara',
    'stress free learning school Vadodara',
    'school with IIT JEE NEET foundation Vadodara',
    'affordable English medium school Vadodara',
    'school with sports and labs Waghodia Road',

    // Scholarship & Concession Queries
    'SNET scholarship 2027',
    'SNET entrance exam Vadodara',
    'SNET 2027 registration',
    'school scholarship exam Vadodara',
    '100 percent scholarship school Vadodara',
    'Early Bird discount school admission Vadodara',
    'merit scholarship school Vadodara',

    // Regional & Gujarati Search Transliterations
    'Vadodara ma best school',
    'Vadodara English medium school',
    'Waghodia road par school',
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
      slogan: 'Big Dreams Need Personal Attention. Complete learning without extra tuition.',
      description:
        'Shree Narayan Vidhyalay is widely recognized as one of the best English-medium schools in Vadodara, Gujarat. Providing complete schooling from Nursery to Std 12 (Science, Commerce, Arts) with strict personal attention (max 20–25 students per class), eliminating extra tuition burdens, and offering the prestigious SNET 100% merit scholarship.',
      knowsAbout: [
        'Best English Medium Education in Vadodara',
        'Top CBSE Pattern Schooling in Waghodia Road',
        'Personal Attention Mentorship with Max 20-25 Students Per Class',
        'Complete Learning in School Without Extra Tuition',
        'Two-Session Concept Mastery System for Middle School',
        'Early Bird Admission Concession (Nursery to Std 5)',
        'SNET 2027 Merit Scholarship up to 100% Fee Concession',
        'Integrated JEE, NEET & Competitive Exam Guidance',
        'Higher Secondary Science, Commerce and Arts Streams',
        'Activity-Based Play & Storytelling Pre-Primary Immersion',
        'Holistic Child Personality and Sports Development',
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
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${dmSans.variable} ${spaceMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preload" as="image" href="/snv_logo_crest.webp" fetchPriority="high" />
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
