'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const FACILITIES = [
  {
    id: 'labs',
    num: '01',
    title: 'Science Laboratories',
    badge: 'Practical Discovery',
    desc: 'State-of-the-art physics, chemistry, and biology labs designed for deep experimental learning and board-level practical mastery.',
    list: [
      'Physics: Mechanics, Optics & Circuitry Stations',
      'Chemistry: Analytical & Organic Reagent Tables',
      'Biology: Specimen Microscopy & Physiology',
      'Supervised Safety Protocols & Workstations',
    ],
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M12 4v12l-6 10h20l-6-10V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 4h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="11" cy="22" r="1.2" fill="currentColor" />
        <circle cx="17" cy="20" r="1.2" fill="currentColor" />
        <circle cx="14" cy="17" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'computer',
    num: '02',
    title: 'Computer Laboratory',
    badge: 'Digital Literacy',
    desc: 'Dedicated digital computing labs with high-speed internet, modern terminals, coding suites, and guided practical IT coursework.',
    list: [
      'Modern High-Speed Workstations',
      'Individual Terminal per Student',
      'Coding, Digital Skills & ICT Curriculum',
      'Filtered Safe Academic Internet',
    ],
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="3" y="5" width="26" height="17" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M9 26h14M16 22v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M7 17h18" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
      </svg>
    ),
  },
  {
    id: 'library',
    num: '03',
    title: 'Library & Research Center',
    badge: 'Knowledge Hub',
    desc: 'A serene sanctuary housing extensive academic references, encyclopedias, journals, and literature that cultivate deep self-paced study.',
    list: [
      'Rich Reference & Fiction Library',
      'Daily Periodicals & Educational Journals',
      'Quiet Study & Reading Carrels',
      'Curated Competitive Exam Archives',
    ],
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="6" width="6" height="20" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="13" y="6" width="6" height="20" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="22" y="6" width="6" height="20" rx="1" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: 'campus',
    num: '04',
    title: 'Campus & Digital Classes',
    badge: 'Infrastructure',
    desc: 'Air-conditioned modern classrooms equipped with interactive smart panels, expansive play zones, and multi-tier CCTV safety.',
    list: [
      'AC Digital Classrooms with Smart Panels',
      'Continuous 24/7 CCTV & Campus Guarding',
      'Open Athletic Grounds & Play Areas',
      'Purified RO Drinking Water Systems',
    ],
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M4 28V14l12-8 12 8v14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="11" y="18" width="10" height="10" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16 18v10" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: 'transport',
    num: '05',
    title: 'Safe Fleet Transport',
    badge: 'Commute',
    desc: 'GPS-tracked buses and dedicated van services connecting surrounding villages and neighborhoods with dependable pick-up and drop-off.',
    list: [
      'Coverage Across Surrounding Village Routes',
      'Real-Time GPS Tracking & Speed Monitoring',
      'Trained Female Attendants & Drivers',
      'Fixed Punctual Morning & Evening Timings',
    ],
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="3" y="10" width="26" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M3 14h26" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="9" cy="26" r="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="23" cy="26" r="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7 10V8a2 2 0 012-2h14a2 2 0 012 2v2" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: 'canteen',
    num: '06',
    title: 'Hygienic Campus Canteen',
    badge: 'Wellness',
    desc: 'Wholesome fresh food and clean supervised breaks. A clean dining facility where students recharge between morning classes and practice.',
    list: [
      'Daily Fresh Hygienic Food Preparation',
      'Strict Cleanliness & Supervised Dining',
      'Wholesome, Student-Friendly Choices',
      'Direct Parent App Notifications',
    ],
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M6 11v13a4 4 0 004 4h12a4 4 0 004-4V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 11h24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M12 4v7M16 4v7M20 4v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
]

export default function FacilitiesSection() {
  const sectionRef  = useRef<HTMLElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)

  /* ── GSAP scroll-triggered entrance animations ── */
  useEffect(() => {
    const bp = window.matchMedia('(max-width: 768px)')
    let ctx: gsap.Context | undefined

    const setup = () => {
      ctx?.revert()
      ctx = gsap.context(() => {
        if (!bp.matches) {
          gsap.fromTo(
            '.facilities-grid--desktop .facility-card',
            { y: 35, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: 'power3.out',
              stagger: 0.1,
              scrollTrigger: {
                trigger: '.facilities-grid--desktop',
                start: 'top 80%',
              },
            }
          )
        } else {
          gsap.fromTo(
            '.facilities-header-anim',
            { y: 25, opacity: 0 },
            {
              y: 0, opacity: 1, duration: 0.5, ease: 'power3.out',
              scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' },
            }
          )
        }
      }, sectionRef)
    }

    setup()
    bp.addEventListener('change', setup)
    return () => { bp.removeEventListener('change', setup); ctx?.revert() }
  }, [])

  /* ── Mobile ping-pong auto-scroll ── */
  useEffect(() => {
    const vp = viewportRef.current
    if (!vp) return

    const bp = window.matchMedia('(max-width: 768px)')
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)')
    let cleanup: (() => void) | undefined

    const startCarousel = () => {
      cleanup?.()
      cleanup = undefined
      if (!bp.matches) return

      let dir = 1
      let frameId = 0
      let touching = false
      let resumeTimer: ReturnType<typeof setTimeout> | undefined

      const loop = () => {
        if (!rm.matches && !touching) {
          const max = vp.scrollWidth - vp.clientWidth
          if (max > 10) {
            if (vp.scrollLeft >= max - 1) dir = -1
            else if (vp.scrollLeft <= 1) dir = 1
            vp.scrollLeft += 0.6 * dir
          }
        }
        frameId = requestAnimationFrame(loop)
      }
      frameId = requestAnimationFrame(loop)

      const onDown = () => {
        touching = true
        clearTimeout(resumeTimer)
      }
      const onUp = () => {
        clearTimeout(resumeTimer)
        resumeTimer = setTimeout(() => { touching = false }, 2500)
      }

      vp.addEventListener('touchstart',  onDown, { passive: true })
      vp.addEventListener('touchend',    onUp,   { passive: true })
      vp.addEventListener('touchcancel', onUp,   { passive: true })

      cleanup = () => {
        cancelAnimationFrame(frameId)
        clearTimeout(resumeTimer)
        vp.removeEventListener('touchstart',  onDown)
        vp.removeEventListener('touchend',    onUp)
        vp.removeEventListener('touchcancel', onUp)
      }
    }

    startCarousel()
    bp.addEventListener('change', startCarousel)
    return () => { bp.removeEventListener('change', startCarousel); cleanup?.() }
  }, [])

  return (
    <section id="facilities" ref={sectionRef} className="facilities">
      <div className="facilities__header facilities-header-anim">
        <span className="facilities__label">05 · Facilities &amp; Campus</span>
        <h2 className="facilities__title">
          Purpose-Built Spaces.<br />
          <em style={{ fontStyle: 'italic', color: 'var(--terracotta)' }}>Where Potential Takes Shape.</em>
        </h2>
      </div>

      {/* ── Desktop Architectural 6-Block Balanced Grid ── */}
      <div className="facilities-grid facilities-grid--desktop">
        {FACILITIES.map((f) => (
          <div key={f.id} className="facility-card">
            <div className="facility-card__header">
              <div className="facility-card__icon">{f.icon}</div>
              <div className="facility-card__meta">
                <span className="facility-card__num">{f.num}</span>
                <span className="facility-card__eyebrow">{f.badge}</span>
              </div>
            </div>

            <h3 className="facility-card__title">{f.title}</h3>
            <p className="facility-card__desc">{f.desc}</p>

            <ul className="facility-card__list">
              {f.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* ── Mobile Carousel ── */}
      <div className="facilities-viewport" ref={viewportRef} aria-label="Facilities carousel">
        <div className="facilities-track">
          {FACILITIES.map((f) => (
            <div key={f.id} className="facility-card facility-card--ticker">
              <div className="facility-card__header">
                <div className="facility-card__icon">{f.icon}</div>
                <div className="facility-card__meta">
                  <span className="facility-card__num">{f.num}</span>
                  <span className="facility-card__eyebrow">{f.badge}</span>
                </div>
              </div>
              <h3 className="facility-card__title">{f.title}</h3>
              <p className="facility-card__desc">{f.desc}</p>
              <ul className="facility-card__list">
                {f.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
