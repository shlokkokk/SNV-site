'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SplitType from 'split-type'

gsap.registerPlugin(ScrollTrigger)

const SESSIONS = [
  {
    num: '01',
    phase: 'TEACH',
    time: '7:30 AM → 12:30 PM',
    title: 'Core Teaching',
    desc: 'Core concepts explained clearly by subject experts. Primary students (Std 1–5) complete their entire academic day here and go home on time with lighter, stress-free learning.',
    badge: 'Std 1–5 Home by 12:30 PM · Lighter Day',
  },
  {
    num: '02',
    phase: 'PRACTISE',
    time: '1:00 PM → 3:00 PM',
    title: 'Guided Practice',
    desc: 'Daily revision, key subject reinforcement, and supervised problem solving inside school under direct teacher guidance. (Std 9–10: 1:00 PM → 2:30 PM board focus). No outside tuition needed.',
    badge: 'Zero Tuition Dependency · Study Inside School',
  },
  {
    num: '03',
    phase: 'MASTER',
    time: '3:15 PM → 5:00 PM',
    title: 'Remedial & Mastery',
    desc: 'Targeted 1-on-1 doubt solving, personalized attention, and rigorous board preparation. (Std 9–10: 2:45 PM → 5:00 PM). Ensures every student masters difficult topics.',
    badge: 'Personal Attention · Exam Mastery',
  },
]

export default function WhyUsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef   = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!titleRef.current) return

    const ctx = gsap.context(() => {
      const lines = titleRef.current!.querySelectorAll('.line span')

      gsap.fromTo(
        lines,
        { y: '110%' },
        {
          y: '0%',
          duration: 1.1,
          ease: 'power4.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 75%',
          },
        }
      )

      gsap.fromTo(
        '.session-card',
        { y: 35, opacity: 0 },
        {
          y: 0, opacity: 1,
          duration: 0.75,
          ease: 'power3.out',
          stagger: 0.14,
          scrollTrigger: {
            trigger: '.session-grid',
            start: 'top 80%',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="why-us">
      <span className="why-us__label">03 · Why Choose Us</span>

      <div ref={titleRef} className="why-us__statement">
        <span className="line"><span>Two Sessions.</span></span>
        <span className="line"><span>No Tuition.</span></span>
        <span className="line"><span className="gold-line">Complete Learning.</span></span>
      </div>

      <p className="why-us__intro">
        Everything your child needs is taught inside school hours — through two sessions and remedial support.
        No separate tuition classes needed. Ever.
      </p>

      {/* 3-Column Architectural Session Grid */}
      <div className="session-grid">
        {SESSIONS.map((s) => (
          <div key={s.num} className="session-card">
            <div className="session-card__header">
              <span className="session-card__phase">{s.num} // {s.phase}</span>
              <span className="session-card__time">{s.time}</span>
            </div>
            <h3 className="session-card__title">{s.title}</h3>
            <p className="session-card__desc">{s.desc}</p>
            <div className="session-card__badge">
              <span className="session-card__badge-dot" aria-hidden="true">◆</span>
              <span>{s.badge}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
