'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SplitType from 'split-type'

gsap.registerPlugin(ScrollTrigger)

const SESSIONS = [
  { time: '7:30 AM → 12:30 PM', label: 'Session 1', sub: 'Teach — Concepts explained clearly' },
  { time: '1:00 PM → 3:00 PM',  label: 'Session 2', sub: 'Practise — Revision & guided practice' },
  { time: '3:15 PM → 5:00 PM',  label: 'Remedial',  sub: 'Master — Extra help & exam prep' },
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
        '.session-item',
        { x: -40, opacity: 0 },
        {
          x: 0, opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: '.session-timeline',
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

      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize: '0.95rem',
        color: 'rgba(250,250,250,0.4)',
        maxWidth: 500,
        lineHeight: 1.8,
        marginTop: '3rem',
      }}>
        Everything your child needs is taught inside school hours — through two sessions and remedial support.
        No separate tuition classes needed. Ever.
      </p>

      <div className="session-timeline">
        {SESSIONS.map((s) => (
          <div key={s.label} className="session-item">
            <span className="session-item__time">{s.time}</span>
            <div className="session-divider" />
            <span className="session-item__label">
              {s.label}
              <em>{s.sub}</em>
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
