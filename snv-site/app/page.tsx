'use client'

import { useState, useCallback } from 'react'
import dynamic from 'next/dynamic'
import SmoothScroll      from '@/components/SmoothScroll'
import Cursor            from '@/components/Cursor'
import Navbar            from '@/components/Navbar'
import HeroSection       from '@/components/HeroSection'
import LegacySection     from '@/components/LegacySection'
import AcademicsSection  from '@/components/AcademicsSection'
import WhyUsSection      from '@/components/WhyUsSection'
import SNESTSection      from '@/components/SNESTSection'
import FacilitiesSection from '@/components/FacilitiesSection'
import AdmissionsBanner  from '@/components/AdmissionsBanner'
import DealRoomSection   from '@/components/DealRoomSection'
import ContactSection    from '@/components/ContactSection'
import Footer            from '@/components/Footer'
import AdmissionsMarquee from '@/components/admissions/AdmissionsMarquee'

const Preloader = dynamic(() => import('@/components/Preloader'), { ssr: false })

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
