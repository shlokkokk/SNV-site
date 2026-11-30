import type { Metadata, Viewport } from 'next'
import AdmissionsTab from '@/components/admissions/AdmissionsTab'
import './globals.css'

export const metadata: Metadata = {
  title: 'Shree Narayan Vidhyalay — Big Dreams Need Personal Attention',
  description:
    'English-medium school in Vadodara offering Nursery to Std 12 — Science, Commerce and Arts. Complete learning without extra tuition. Admissions open from 24 November 2026.',
  keywords: [
    'Shree Narayan Vidhyalay',
    'school Vadodara',
    'English medium school',
    'JEE NEET Vadodara',
    'best school Waghodia Road',
    'S-NEST scholarship',
  ],
  openGraph: {
    title: 'Shree Narayan Vidhyalay — Big Dreams Need Personal Attention',
    description: 'Nursery to Std 12 · English Medium · Vadodara. No extra tuition needed.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0E0E0E',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <div className="grain" aria-hidden="true" />
        {children}
        <AdmissionsTab />
      </body>
    </html>
  )
}
