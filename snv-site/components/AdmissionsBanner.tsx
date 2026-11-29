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
      el.querySelectorAll('.adm-reveal'),
      { y: 35, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
        },
      }
    )
  }, [])

  return (
    <section ref={bannerRef} id="admissions-announcement" className="adm-editorial">
      {/* Structural Framing Grid */}
      <div className="adm-editorial__grid">
        
        {/* Left Column: Bold Architectural Typographic Anchor */}
        <div className="adm-editorial__hero-col adm-reveal">
          <div className="adm-editorial__tag">
            <span className="adm-editorial__tag-dot" aria-hidden="true" />
            <span className="adm-editorial__tag-text">Official Notification · AY 2027–28</span>
          </div>

          <h2 className="adm-editorial__heading">
            ADMISSIONS<br />
            <em>OPEN</em>
          </h2>

          <div className="adm-editorial__date-badge">
            <span className="adm-editorial__date-label">COMMENCING</span>
            <span className="adm-editorial__date-val">1st December 2026</span>
          </div>

          <p className="adm-editorial__mission">
            &ldquo;Complete learning without extra tuition.&rdquo; Lessons, practice, and doubts are all covered inside school hours with maximum 20 to 25 students per class.
          </p>
        </div>

        {/* Right Column: High-Status Action & Admission Desk Terminal */}
        <div className="adm-editorial__action-col adm-reveal">
          <div className="adm-terminal">
            <div className="adm-terminal__header">
              <span className="adm-terminal__title">ADMISSIONS DESK · DIRECT ENQUIRY</span>
              <span className="adm-terminal__status">ACCEPTING INQUIRIES</span>
            </div>

            <div className="adm-terminal__body">
              <div className="adm-terminal__streams">
                <div className="adm-stream-tag">Nursery – Pre-Primary</div>
                <div className="adm-stream-tag">Std 1 to 8 (Max 20/class)</div>
                <div className="adm-stream-tag">Std 9 &amp; 10 (Boards)</div>
                <div className="adm-stream-tag">Std 11 &amp; 12 Sci · Comm · Arts</div>
              </div>

              <div className="adm-terminal__contact-box">
                <span className="adm-terminal__contact-label">Direct Admission Line</span>
                <a href="tel:+919537575959" className="adm-terminal__phone">
                  <span className="adm-terminal__phone-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                  </span>
                  <span>95375 75959</span>
                </a>
              </div>

              <div className="adm-terminal__ctas">
                <a
                  href="https://wa.me/919537575959?text=Hi%2C%20I%20want%20to%20enquire%20about%20Admissions%20at%20Shree%20Narayan%20Vidhyalay"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="adm-btn adm-btn--gold"
                >
                  <span>WhatsApp Admission Desk</span>
                  <span aria-hidden="true">↗</span>
                </a>

                <a
                  href="tel:+919537575959"
                  className="adm-btn adm-btn--ghost"
                >
                  <span>Call 95375 75959</span>
                </a>
              </div>

              <div className="adm-terminal__footer">
                <span>Near Gurukul Char Rasta, Waghodia-Dabhoi Ring Road, Vadodara</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
