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
  const sectionRef   = useRef<HTMLElement>(null)
  const viewportRef  = useRef<HTMLDivElement>(null)
  const trackRef     = useRef<HTMLDivElement>(null)
  const isDragging   = useRef(false)
  const startX       = useRef(0)
  const startScroll  = useRef(0)
  const rafId        = useRef<number>(0)
  const autoSpeed    = useRef(0.6) // smooth auto-advance speed
  const resumeTimer  = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // DESKTOP entrance animation (unchanged)
      const isDesktop = window.matchMedia('(min-width: 769px)').matches
      if (isDesktop) {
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
        // MOBILE entrance: immediate, stunning floating scale & fade up into view
        gsap.fromTo(
          '.facilities-header-anim',
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
            },
          }
        )

        gsap.fromTo(
          '.facility-card--ticker',
          { y: 40, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.facilities-viewport',
              start: 'top 85%',
            },
          }
        )
      }
    }, sectionRef)

    // Mobile continuous smooth auto-scroll + interactive drag/swipe
    const isMobile = window.matchMedia('(max-width: 768px)').matches
    const vp = viewportRef.current
    if (!isMobile || !vp) {
      return () => ctx.revert()
    }

    let direction = 1
    let scrollPos = vp.scrollLeft
    let isReversing = false

    const loop = () => {
      if (!isDragging.current) {
        const maxScroll = Math.max(0, vp.scrollWidth - vp.clientWidth)

        if (maxScroll > 10) {
          // If we reach either boundary, pause gently then softly reverse
          if (scrollPos >= maxScroll - 1 && direction === 1 && !isReversing) {
            isReversing = true
            direction = 0
            setTimeout(() => {
              direction = -1
              isReversing = false
            }, 1200)
          } else if (scrollPos <= 1 && direction === -1 && !isReversing) {
            isReversing = true
            direction = 0
            setTimeout(() => {
              direction = 1
              isReversing = false
            }, 1200)
          }

          scrollPos += autoSpeed.current * direction
          scrollPos = Math.max(0, Math.min(scrollPos, maxScroll))
          vp.scrollLeft = scrollPos
        }
      } else {
        scrollPos = vp.scrollLeft
      }

      rafId.current = requestAnimationFrame(loop)
    }

    rafId.current = requestAnimationFrame(loop)

    // Touch & Drag events for fluid interactive swiping
    const onTouchStart = (e: TouchEvent) => {
      isDragging.current = true
      startX.current = e.touches[0].pageX
      startScroll.current = vp.scrollLeft
      scrollPos = vp.scrollLeft
      if (resumeTimer.current) clearTimeout(resumeTimer.current)
    }

    const onTouchMove = (e: TouchEvent) => {
      if (!isDragging.current) return
      const diff = e.touches[0].pageX - startX.current
      vp.scrollLeft = startScroll.current - diff
      scrollPos = vp.scrollLeft
    }

    const onTouchEnd = () => {
      isDragging.current = false
      scrollPos = vp.scrollLeft
      // Pause auto-scroll briefly after manual touch swipe so user can comfortably read
      const prevSpeed = autoSpeed.current
      autoSpeed.current = 0
      if (resumeTimer.current) clearTimeout(resumeTimer.current)
      resumeTimer.current = setTimeout(() => {
        autoSpeed.current = prevSpeed || 0.5
      }, 3000)
    }

    vp.addEventListener('touchstart', onTouchStart, { passive: true })
    vp.addEventListener('touchmove', onTouchMove, { passive: true })
    vp.addEventListener('touchend', onTouchEnd, { passive: true })
    vp.addEventListener('touchcancel', onTouchEnd, { passive: true })

    return () => {
      ctx.revert()
      cancelAnimationFrame(rafId.current)
      if (resumeTimer.current) clearTimeout(resumeTimer.current)
      vp.removeEventListener('touchstart', onTouchStart)
      vp.removeEventListener('touchmove', onTouchMove)
      vp.removeEventListener('touchend', onTouchEnd)
      vp.removeEventListener('touchcancel', onTouchEnd)
    }
  }, [])

  // Desktop grid cards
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

  return (
    <section id="facilities" ref={sectionRef} className="facilities">
      <div className="facilities__header facilities-header-anim">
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

      {/* Mobile interactive viewport with swipe/drag */}
      <div className="facilities-viewport" ref={viewportRef} aria-label="Facilities carousel">
        <div className="facilities-track" ref={trackRef}>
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
