'use client'

import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { value: '51+', label: 'Years of Combined Educational Legacy' },
  { value: '20',  label: 'Max Students per Class (Std 1–8)' },
  { value: '25',  label: 'Max Students per Class (Std 9–12)' },
  { value: '360°', label: 'Holistic Student Development' },
]

const LEADERS = [
  { role: 'Director', name: 'Swapnil Shah', note: '29+ years · Founder, SSIC' },
  { role: 'Director', name: 'Pratik Desai', note: '22+ years · KAI-VIDHYA' },
  { role: 'Principal', name: 'Parmar Jitendrakumar', note: 'Leading since 2011' },
]

export default function LegacySection() {
  const [isMobile, setIsMobile] = useState(false)
  const wrapperRef = useRef<HTMLDivElement>(null)
  const trackRef   = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  useEffect(() => {
    // Only enable horizontal GSAP pinning on desktop - 100% UNTOUCHED
    if (window.innerWidth <= 768) return

    const ctx = gsap.context(() => {
      const track = trackRef.current
      const wrapper = wrapperRef.current
      if (!track || !wrapper) return

      const totalScroll = track.scrollWidth - window.innerWidth

      gsap.to(track, {
        x: -totalScroll,
        ease: 'none',
        scrollTrigger: {
          trigger: wrapper,
          start: 'top top',
          end: `+=${totalScroll}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      // Counter animation for stat values
      document.querySelectorAll('.stat-counter').forEach((el) => {
        const target = parseFloat(el.getAttribute('data-target') || '0')
        if (isNaN(target)) return
        const obj = { val: 0 }
        gsap.to(obj, {
          val: target,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
          onUpdate() {
            el.textContent = Math.round(obj.val).toString()
          },
        })
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <div ref={wrapperRef} className="legacy-wrapper" style={{ position: 'relative', width: '100%', overflow: 'hidden' }}>
      <div
        className="legacy-sticky"
        style={
          isMobile
            ? { position: 'relative', width: '100%', overflow: 'hidden' }
            : { position: 'relative', height: '100vh', width: '100%', overflow: 'hidden' }
        }
      >
        <div
          ref={trackRef}
          className="legacy-track"
          style={
            isMobile
              ? {
                  display: 'flex',
                  width: '100%',
                  overflowX: 'auto',
                  scrollSnapType: 'x mandatory',
                  WebkitOverflowScrolling: 'touch',
                  scrollbarWidth: 'none',
                }
              : { display: 'flex', height: '100%', width: '400vw', willChange: 'transform' }
          }
        >
          {/* Panel 01 — Vision */}
          <div
            className="legacy-panel legacy-panel--cream"
            style={
              isMobile
                ? {
                    width: '100vw',
                    minHeight: '80vh',
                    flexShrink: 0,
                    scrollSnapAlign: 'start',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '3rem 1.5rem',
                    boxSizing: 'border-box',
                  }
                : {
                    width: '100vw',
                    height: '100vh',
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '4rem 6rem',
                    boxSizing: 'border-box',
                  }
            }
          >
            <div style={{ maxWidth: 750 }}>
              <span className="legacy-panel__number">01 · VISION</span>
              <blockquote className="legacy-panel__quote">
                To raise <em>confident, capable</em> and value-driven young minds who are ready for the world.
              </blockquote>
              <p style={{ marginTop: '2rem', fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--muted)', lineHeight: 1.7 }}>
                Shree Narayan Vidhyalay, Waghodia Road, Vadodara.<br />
                English-medium · Nursery to Std 12.
              </p>
            </div>
          </div>

          {/* Panel 02 — Mission */}
          <div
            className="legacy-panel legacy-panel--dark"
            style={
              isMobile
                ? {
                    width: '100vw',
                    minHeight: '80vh',
                    flexShrink: 0,
                    scrollSnapAlign: 'start',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '3rem 1.5rem',
                    boxSizing: 'border-box',
                  }
                : {
                    width: '100vw',
                    height: '100vh',
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '4rem 6rem',
                    boxSizing: 'border-box',
                  }
            }
          >
            <div style={{ maxWidth: 750, width: '100%' }}>
              <span className="legacy-panel__number" style={{ color: 'var(--gold)' }}>02 · MISSION</span>
              {[
                'Strong basics through expert, concept-based teaching',
                'Personal care and regular assessment for every child',
                'Sports, activities and values alongside academics',
                'A clear path from school to higher education and careers',
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    padding: '1.25rem 0',
                    borderTop: '1px solid rgba(250,250,250,0.07)',
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: '1.25rem',
                  }}
                >
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--gold)', flexShrink: 0 }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1rem, 4vw, 1.6rem)', fontWeight: 400, color: 'var(--white)', lineHeight: 1.25 }}>
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Panel 03 — Numbers */}
          <div
            className="legacy-panel legacy-panel--gold"
            style={
              isMobile
                ? {
                    width: '100vw',
                    minHeight: '80vh',
                    flexShrink: 0,
                    scrollSnapAlign: 'start',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '3rem 1.5rem',
                    boxSizing: 'border-box',
                  }
                : {
                    width: '100vw',
                    height: '100vh',
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '4rem 6rem',
                    boxSizing: 'border-box',
                  }
            }
          >
            <div style={{ maxWidth: 850, width: '100%' }}>
              <span className="legacy-panel__number">03 · BY THE NUMBERS</span>
              <div className="legacy-stats">
                {STATS.map((s) => {
                  const numericPart = parseFloat(s.value)
                  const hasNum = !isNaN(numericPart)
                  return (
                    <div key={s.label}>
                      <div className="legacy-stat__value">
                        {hasNum ? (
                          <>
                            <span className="stat-counter" data-target={numericPart}>
                              {numericPart}
                            </span>
                            {s.value.replace(String(numericPart), '')}
                          </>
                        ) : (
                          s.value
                        )}
                      </div>
                      <div className="legacy-stat__label">{s.label}</div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Panel 04 — Leadership */}
          <div
            className="legacy-panel legacy-panel--cream"
            style={
              isMobile
                ? {
                    width: '100vw',
                    minHeight: '80vh',
                    flexShrink: 0,
                    scrollSnapAlign: 'start',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '3rem 1.5rem',
                    boxSizing: 'border-box',
                  }
                : {
                    width: '100vw',
                    height: '100vh',
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '4rem 6rem',
                    boxSizing: 'border-box',
                  }
            }
          >
            <div style={{ maxWidth: 850, width: '100%' }}>
              <span className="legacy-panel__number" style={{ color: 'var(--terracotta)' }}>04 · LEADERSHIP</span>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.75rem, 5vw, 3rem)',
                  fontWeight: 400,
                  color: 'var(--ink)',
                  marginBottom: '2rem',
                  letterSpacing: '-0.02em',
                }}
              >
                A team built on <em style={{ fontStyle: 'italic', color: 'var(--terracotta)' }}>decades of expertise.</em>
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                {LEADERS.map((l) => (
                  <div
                    key={l.name}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: isMobile ? '80px 1fr' : '120px 1fr auto',
                      alignItems: 'center',
                      padding: '1rem 0',
                      borderTop: '1px solid rgba(14,14,14,0.1)',
                      gap: '0.75rem',
                    }}
                  >
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)' }}>
                      {l.role}
                    </span>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 400, color: 'var(--ink)' }}>
                      {l.name}
                    </span>
                    {!isMobile && (
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--muted)', letterSpacing: '0.1em' }}>
                        {l.note}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Swipe Guidance Indicator */}
        {isMobile && (
          <div
            style={{
              padding: '0.75rem',
              textAlign: 'center',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--muted)',
              background: 'transparent',
              pointerEvents: 'none',
            }}
          >
            ← Swipe to view all 4 slides →
          </div>
        )}
      </div>
    </div>
  )
}
