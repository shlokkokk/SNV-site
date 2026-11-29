'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const FACILITIES = [
  {
    id: 'labs',
    title: 'Science Laboratories',
    desc: 'Hands-on practicals bring Physics, Chemistry and Biology to life — so students understand concepts by seeing and trying them.',
    list: ['Physics Lab', 'Chemistry Lab', 'Biology Lab'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M12 4v12l-6 10h20l-6-10V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 4h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="11" cy="22" r="1" fill="currentColor" />
        <circle cx="17" cy="20" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'library',
    title: 'Library',
    desc: 'A calm, well-stocked reading space that builds the habit of reading, research and self-study.',
    list: ['Story Books', 'Reference Books', 'Newspapers & Magazines'],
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
    desc: 'AC classrooms with digital boards, play areas, and a CCTV-monitored safe environment.',
    list: ['AC Classrooms', 'Digital Boards', 'CCTV Monitored', 'Play & Sports Areas'],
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
    title: 'Transport',
    desc: 'Van and bus facility from surrounding areas. Convenient pick-up and drop-off — parents worry less.',
    list: ['Village Routes', 'Morning & Evening', 'Safe & Monitored'],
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
    title: 'School App',
    desc: "Your child's school day, in your pocket. Attendance · Homework · Test results · Fee reminders.",
    list: ['Attendance Updates', 'Real-time Progress', 'Fee Reminders', 'Homework & Notices'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="9" y="3" width="14" height="26" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M14 27h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M12 7h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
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
            { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
            {
              clipPath: 'inset(0 0% 0 0)',
              opacity: 1,
              duration: 0.9,
              ease: 'power4.out',
              stagger: 0.12,
              scrollTrigger: {
                trigger: '.facilities-grid--desktop',
                start: 'top 75%',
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
          gsap.fromTo(
            '.facility-card--ticker',
            { y: 30, opacity: 0 },
            {
              y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power3.out',
              scrollTrigger: { trigger: '.facilities-viewport', start: 'top 85%' },
            }
          )
        }
      }, sectionRef)
    }

    setup()
    bp.addEventListener('change', setup)
    return () => { bp.removeEventListener('change', setup); ctx?.revert() }
  }, [])

  /* ── Mobile ping-pong auto-scroll (pure RAF, no DOM duplication) ── */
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
        <span className="facilities__label">05 · Facilities</span>
        <h2 className="facilities__title">
          Spaces That<br />
          <em style={{ fontStyle: 'italic', color: 'var(--terracotta)' }}>Inspire Learning.</em>
        </h2>
      </div>

      {/* ── Desktop five-block grid ── */}
      <div className="facilities-grid facilities-grid--desktop">
        {FACILITIES.map((f, i) => (
          <div key={f.id} className={`facility-card${i === 0 ? ' facility-card--large' : ''}`}>
            {/* Science Labs: architectural oversized number as background element */}
            {i === 0 && (
              <span className="facility-card__bg-num" aria-hidden="true">3</span>
            )}
            <div className="facility-card__icon">{f.icon}</div>
            <h3 className="facility-card__title">{f.title}</h3>
            <p className="facility-card__desc">{f.desc}</p>
            <ul className="facility-card__list">
              {f.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {i === 0 && (
              <div className="facility-card__labs-footer">
                <span>Physics</span>
                <span aria-hidden="true">·</span>
                <span>Chemistry</span>
                <span aria-hidden="true">·</span>
                <span>Biology</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* ── Mobile carousel (ping-pong, no duplication) ── */}
      <div className="facilities-viewport" ref={viewportRef} aria-label="Facilities carousel">
        <div className="facilities-track">
          {FACILITIES.map((f) => (
            <div key={f.id} className="facility-card facility-card--ticker">
              <div className="facility-card__icon">{f.icon}</div>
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
