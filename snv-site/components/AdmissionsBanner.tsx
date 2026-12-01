'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const WA_ENQUIRE = 'https://wa.me/919537575959?text=Hi%2C%20I%20want%20to%20enquire%20about%20admissions%20at%20Shree%20Narayan%20Vidhyalay'

export default function AdmissionsBanner() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      // Stagger-reveal the info panel items
      gsap.fromTo(
        '.adm-panel__reveal',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 78%',
          },
        }
      )

      // Slide the giant bg text in from left
      gsap.fromTo(
        '.adm-bg-word',
        { x: '-8%', opacity: 0 },
        {
          x: '0%',
          opacity: 1,
          duration: 1.4,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
          },
        }
      )
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="admissions-announcement"
      className="adm-spread"
      aria-label="Admissions Information"
    >
      {/* ── Background monolithic typography ── */}
      <div className="adm-spread__bg" aria-hidden="true">
        <span className="adm-bg-word adm-bg-word--1">ADMISSIONS</span>
        <span className="adm-bg-word adm-bg-word--2">OPEN</span>
      </div>

      {/* ── Foreground: editorial layout grid ── */}
      <div className="adm-spread__content">

        {/* Left column: status + date anchor */}
        <div className="adm-spread__left adm-panel__reveal">
          <div className="adm-status-line">
            <span className="adm-status-dot" aria-hidden="true" />
            <span className="adm-status-label">Official Notification · Academic Year 2027–28</span>
          </div>

          <div className="adm-spread__date-block">
            <span className="adm-date-label">COMMENCING</span>
            <span className="adm-date-value">
              1st December <em>2026</em>
            </span>
          </div>

          <div className="adm-early-bird-callout">
            <span className="adm-early-bird-kicker">
              <span className="adm-early-bird-star" aria-hidden="true">◆</span>
              EARLY BIRD DISCOUNT · TILL 31 DEC
            </span>
            <strong className="adm-early-bird-heading">
              Save on School Fees — Nursery to Std 5
            </strong>
            <p className="adm-early-bird-sub">
              Apply before 31st December 2026 to get the early bird discount.
            </p>
          </div>

          <p className="adm-spread__mission">
            &ldquo;Complete learning without extra tuition.&rdquo;<br />
            All lessons, practice &amp; doubts resolved within school hours.
            Maximum <strong>20–25 students</strong> per class.
          </p>
        </div>

        {/* Right column: direct contact panel */}
        <div className="adm-spread__right">

          {/* Stream grid */}
          <div className="adm-panel__reveal adm-streams-grid">
            <div className="adm-stream-row">
              <span className="adm-stream-num">01</span>
              <span className="adm-stream-name">Nursery &amp; Pre-Primary</span>
            </div>
            <div className="adm-stream-row">
              <span className="adm-stream-num">02</span>
              <span className="adm-stream-name">Std 1 – 8 &nbsp;<em>(Max 20/class)</em></span>
            </div>
            <div className="adm-stream-row">
              <span className="adm-stream-num">03</span>
              <span className="adm-stream-name">Std 9 &amp; 10 &nbsp;<em>(Boards)</em></span>
            </div>
            <div className="adm-stream-row">
              <span className="adm-stream-num">04</span>
              <span className="adm-stream-name">Std 11 &amp; 12 &nbsp;<em>Sci · Comm · Arts</em></span>
            </div>
          </div>

          {/* Divider */}
          <div className="adm-panel__reveal adm-divider" aria-hidden="true" />

          {/* Phone prominence */}
          <div className="adm-panel__reveal adm-contact-block">
            <span className="adm-contact-label">Direct Admission Line</span>
            <a href="tel:+919537575959" className="adm-phone-link">
              <svg className="adm-phone-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              <span>95375 75959</span>
            </a>
          </div>

          {/* CTAs */}
          <div className="adm-panel__reveal adm-cta-row">
            <a
              href={WA_ENQUIRE}
              target="_blank"
              rel="noopener noreferrer"
              className="adm-cta adm-cta--primary"
            >
              <span>WhatsApp Enquiry</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href="tel:+919537575959"
              className="adm-cta adm-cta--ghost"
            >
              <span>Call Directly</span>
            </a>
          </div>

          <p className="adm-panel__reveal adm-address">
            Near Gurukul Char Rasta, Waghodia-Dabhoi Ring Road, Vadodara
          </p>

        </div>
      </div>
    </section>
  )
}
