'use client'

import dynamic from 'next/dynamic'
import SmoothScroll      from '@/components/SmoothScroll'
import Cursor            from '@/components/Cursor'
import Preloader         from '@/components/Preloader'
import Navbar            from '@/components/Navbar'
import HeroSection       from '@/components/HeroSection'
import AdmissionsMarquee from '@/components/admissions/AdmissionsMarquee'

const LegacySection     = dynamic(() => import('@/components/LegacySection'))
const AcademicsSection  = dynamic(() => import('@/components/AcademicsSection'))
const WhyUsSection      = dynamic(() => import('@/components/WhyUsSection'))
const SNESTSection      = dynamic(() => import('@/components/SNESTSection'))
const FacilitiesSection = dynamic(() => import('@/components/FacilitiesSection'))
const AdmissionsBanner  = dynamic(() => import('@/components/AdmissionsBanner'))
const DealRoomSection   = dynamic(() => import('@/components/DealRoomSection'))
const ContactSection    = dynamic(() => import('@/components/ContactSection'))
const Footer            = dynamic(() => import('@/components/Footer'))

export default function Home() {
  return (
    <SmoothScroll>
      <Cursor />
      <Preloader />
      <main style={{ minHeight: '100vh' }}>
        <Navbar />
        <HeroSection />
        <AdmissionsMarquee />
        <LegacySection />
        <AcademicsSection />
        <WhyUsSection />
        <SNESTSection />
        <FacilitiesSection />
        <AdmissionsBanner />
        <DealRoomSection />
        <ContactSection />
        <Footer />
      </main>
    </SmoothScroll>
  )
}
