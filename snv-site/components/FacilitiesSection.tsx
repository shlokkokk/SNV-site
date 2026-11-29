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
    desc: 'Your child\'s school day, in your pocket. Attendance · Homework · Test results · Fee reminders.',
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
  const tickerRef   = useRef<HTMLDivElement>(null)
  const trackRef    = useRef<HTMLDivElement>(null)
  const pausedRef   = useRef(false)
  const rafRef      = useRef<number>(0)
  const posRef      = useRef(0)

  useEffect(() => {
    // Desktop reveal animation (unchanged)
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.facility-card',
        { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
        {
          clipPath: 'inset(0 0% 0 0)',
          opacity: 1,
          duration: 0.9,
          ease: 'power4.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: '.facilities-grid',
            start: 'top 75%',
          },
        }
      )
    }, sectionRef)

    // Mobile infinite ticker (only on touch devices)
    const isMobile = window.matchMedia('(max-width: 768px)').matches
    if (!isMobile || !tickerRef.current || !trackRef.current) {
      return () => ctx.revert()
    }

    const ticker = tickerRef.current
    const track  = trackRef.current
    const SPEED  = 0.45 // px per frame — slow & readable

    // Duplicate cards for seamless loop
    const clone = track.cloneNode(true) as HTMLDivElement
    clone.setAttribute('aria-hidden', 'true')
    ticker.appendChild(clone)

    const getTrackWidth = () => track.scrollWidth

    const step = () => {
      if (!pausedRef.current) {
        posRef.current -= SPEED
        const tw = getTrackWidth()
        // Reset when first copy fully scrolled out
        if (Math.abs(posRef.current) >= tw) posRef.current = 0
        ticker.style.transform = `translateX(${posRef.current}px)`
      }
      rafRef.current = requestAnimationFrame(step)
    }

    rafRef.current = requestAnimationFrame(step)

    // Pause on touch
    const pause  = () => { pausedRef.current = true }
    const resume = () => { pausedRef.current = false }
    ticker.addEventListener('touchstart', pause,  { passive: true })
    ticker.addEventListener('touchend',   resume, { passive: true })
    ticker.addEventListener('touchcancel',resume, { passive: true })

    return () => {
      ctx.revert()
      cancelAnimationFrame(rafRef.current)
      ticker.removeEventListener('touchstart',  pause)
      ticker.removeEventListener('touchend',    resume)
      ticker.removeEventListener('touchcancel', resume)
    }
  }, [])

  // Desktop grid cards (with large card spanning 2 rows)
  const desktopCards = FACILITIES.map((f, i) => (
    <div key={f.id} className={`facility-card${i === 0 ? ' facility-card--large' : ''}`}>
      <div className="facility-card__icon">{f.icon}</div>
      <h3 className="facility-card__title">{f.title}</h3>
      <p className="facility-card__desc">{f.desc}</p>
      <ul className="facility-card__list">
        {f.list.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  ))

  // Mobile ticker cards (all equal width, no large variant)
  const tickerCards = FACILITIES.map((f) => (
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
  ))

  return (
    <section id="facilities" ref={sectionRef} className="facilities">
      <div className="facilities__header">
        <span className="facilities__label">05 · Facilities</span>
        <h2 className="facilities__title">
          Spaces That<br />
          <em style={{ fontStyle: 'italic', color: 'var(--terracotta)' }}>Inspire Learning.</em>
        </h2>
      </div>

      {/* Desktop grid */}
      <div className="facilities-grid facilities-grid--desktop">
        {desktopCards}
      </div>

      {/* Mobile infinite ticker */}
      <div className="facilities-ticker-wrap" aria-label="Facilities carousel">
        <div className="facilities-ticker" ref={tickerRef}>
          <div className="facilities-ticker__track" ref={trackRef}>
            {tickerCards}
          </div>
        </div>
      </div>
    </section>
  )
}
