'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function AdmissionsBanner() {
  const bannerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = bannerRef.current
    if (!el) return

    gsap.fromTo(
      el.querySelectorAll('.adm-anim'),
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
        },
      }
    )
  }, [])

  return (
    <section ref={bannerRef} className="admissions-banner" aria-label="Admissions Open Announcement">
      <div className="admissions-banner__glow" aria-hidden="true" />
      <div className="admissions-banner__inner">
        
        {/* Top Tagline */}
        <div className="admissions-banner__top adm-anim">
          <span className="admissions-banner__badge">
            <span className="admissions-banner__pulse" />
            Academic Year 2027–28
          </span>
          <span className="admissions-banner__date">From 1st December 2026</span>
        </div>

        {/* Big Editorial Headline */}
        <div className="admissions-banner__main adm-anim">
          <h2 className="admissions-banner__title">
            Admissions <span className="admissions-banner__title-accent">Open</span>
          </h2>
          <p className="admissions-banner__subtitle">
            Give your child the foundation they deserve. Limited seats available for Pre-Primary to Higher Secondary.
          </p>
        </div>

        {/* Action Button & Contact */}
        <div className="admissions-banner__action adm-anim">
          <a
            href="tel:+919537575959"
            className="admissions-banner__call-btn"
          >
            <span className="admissions-banner__call-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </span>
            <span className="admissions-banner__call-text">
              <span className="admissions-banner__call-label">Direct Admission Desk</span>
              <span className="admissions-banner__call-num">95375 75959</span>
            </span>
          </a>

          <a
            href="https://wa.me/919537575959?text=Hi%2C%20I%20want%20to%20enquire%20about%20admissions%20at%20Shree%20Narayan%20Vidhyalay"
            target="_blank"
            rel="noopener noreferrer"
            className="admissions-banner__wa-btn"
          >
            <span>WhatsApp Enquiry</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

      </div>
    </section>
  )
}
