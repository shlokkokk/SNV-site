'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const FACILITIES = [
  {
    id: 'labs',
    title: 'Science Laboratories',
    badge: 'Hands-on Discovery',
    desc: 'State-of-the-art, fully-equipped physics, chemistry, and biology labs designed for deep experimental learning and board-level practical mastery.',
    labsList: [
      { name: 'Physics Laboratory', focus: 'Mechanics, Optics & Circuitry' },
      { name: 'Chemistry Laboratory', focus: 'Analytical & Organic Reagent Workstations' },
      { name: 'Biology Laboratory', focus: 'Specimen Microscopy & Physiology Studies' },
      { name: 'Computer Laboratory', focus: 'Modern Terminals, Digital Literacy & Practical IT' },
    ],
    features: ['Individual experiment stations', 'Board & competitive exam compliant', 'Supervised safety protocols', 'Dedicated Computer Systems'],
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
    id: 'library',
    title: 'Library & Research Center',
    desc: 'A serene sanctuary housing extensive academic references, encyclopedias, journals, and literature that cultivate deep reading and self-paced study.',
    list: ['Rich Reference Library', 'Newspapers & Periodicals', 'Silent Study Carrels'],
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
    title: 'Campus & Infrastructure',
    desc: 'Air-conditioned modern classrooms equipped with interactive smart panels, expansive play zones, and multi-tier CCTV safety.',
    list: ['AC Digital Classrooms', 'Smart Interactive Panels', '24/7 CCTV & Security', 'Sports & Activity Grounds'],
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
    title: 'Safe Fleet Transport',
    desc: 'GPS-tracked buses and dedicated van services connecting surrounding villages and neighborhoods with dependable pick-up and drop-off.',
    list: ['Surrounding Village Routes', 'GPS Tracked & Monitored', 'Trained Drivers & Attendants'],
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
    id: 'app',
    title: 'Integrated School App',
    desc: 'Real-time school updates in parents\' hands: automated attendance notifications, academic test results, homework diaries, and notices.',
    list: ['Instant Attendance Alerts', 'Exam Analytics & Reports', 'Direct Homework Feeds', 'Circulars & Fee Reminders'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="9" y="3" width="14" height="26" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M14 27h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M12 7h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'canteen',
    title: 'Hygienic Campus Canteen',
    desc: 'Fresh food, happy breaks. A clean, friendly canteen where students recharge with wholesome food between morning sessions and afternoon practice.',
    list: ['Hygienic Preparation & Serving', 'Healthy Student-Friendly Choices', 'Clean Supervised Dining Space'],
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

  const labsCard = FACILITIES[0]
  const otherCards = FACILITIES.slice(1)

  return (
    <section id="facilities" ref={sectionRef} className="facilities">
      <div className="facilities__header facilities-header-anim">
        <span className="facilities__label">05 · Facilities &amp; Campus</span>
        <h2 className="facilities__title">
          Purpose-Built Spaces.<br />
          <em style={{ fontStyle: 'italic', color: 'var(--terracotta)' }}>Where Potential Takes Shape.</em>
        </h2>
      </div>

      {/* ── Desktop Architectural 5-Block Grid ── */}
      <div className="facilities-grid facilities-grid--desktop">
        
        {/* Large Feature Block: Science Laboratories */}
        <div className="facility-card facility-card--large">
          <div className="facility-card__large-header">
            <div className="facility-card__icon">{labsCard.icon}</div>
            <span className="facility-card__eyebrow">{labsCard.badge}</span>
          </div>

          <div className="facility-card__large-body">
            <h3 className="facility-card__title facility-card__title--large">{labsCard.title}</h3>
            <p className="facility-card__desc facility-card__desc--large">{labsCard.desc}</p>

            {/* 3 Dedicated Lab Modules inside the big card */}
            <div className="facility-labs-grid">
              {labsCard.labsList?.map((lab, idx) => (
                <div key={lab.name} className="facility-lab-item">
                  <div className="facility-lab-item__top">
                    <span className="facility-lab-item__num">0{idx + 1}</span>
                    <h4 className="facility-lab-item__name">{lab.name}</h4>
                  </div>
                  <p className="facility-lab-item__focus">{lab.focus}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="facility-card__large-footer">
            <div className="facility-card__badges">
              {labsCard.features?.map((f) => (
                <span key={f} className="facility-badge">{f}</span>
              ))}
            </div>
          </div>
        </div>

        {/* 4 Regular Blocks: 2x2 side grid */}
        <div className="facilities-subgrid">
          {otherCards.map((f) => (
            <div key={f.id} className="facility-card">
              <div className="facility-card__icon">{f.icon}</div>
              <h3 className="facility-card__title">{f.title}</h3>
              <p className="facility-card__desc">{f.desc}</p>
              <ul className="facility-card__list">
                {f.list?.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>

      {/* ── Mobile Carousel ── */}
      <div className="facilities-viewport" ref={viewportRef} aria-label="Facilities carousel">
        <div className="facilities-track">
          {FACILITIES.map((f) => (
            <div key={f.id} className="facility-card facility-card--ticker">
              <div className="facility-card__icon">{f.icon}</div>
              <h3 className="facility-card__title">{f.title}</h3>
              <p className="facility-card__desc">{f.desc}</p>
              <ul className="facility-card__list">
                {(f.list || f.features)?.map((item) => (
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
