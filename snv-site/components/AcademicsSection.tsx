'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PROGRAMS = [
  {
    num: '01',
    name: 'Nursery & KG',
    tag: 'Early Years',
    desc: 'Play-based learning. English from day one. AC classrooms, digital boards.',
    details: ['Learning through play', 'English from day one', 'Early numbers & pre-reading', 'Creativity & expression'],
  },
  {
    num: '02',
    name: 'Std 1 to 8',
    tag: 'Foundation',
    desc: 'Strong roots for every learner. Max 20 students per class. Two-session teaching (Std 6–8).',
    details: ['Language skills', 'Maths confidence', 'Curiosity & good habits', 'Co-curricular activities'],
  },
  {
    num: '03',
    name: 'Std 9 & 10',
    tag: 'Board Prep',
    desc: 'Complete under one roof. No extra tuition. Max 25 per class. Session 1 · Session 2 · Remedial.',
    details: ['Chapter tests after every topic', 'Board-pattern practice', 'Real-time parent updates', 'Remedial support'],
  },
  {
    num: '04',
    name: 'Std 11–12 Science',
    tag: 'JEE · NEET · GUJCET',
    desc: 'Boards, JEE and NEET preparation under one roof. Physics, Chemistry, Biology labs.',
    details: ['Group A — Maths (JEE)', 'Group B — Biology (NEET)', 'GSEB Board', 'Expert faculty, both sessions'],
  },
  {
    num: '05',
    name: 'Std 11–12 Commerce',
    tag: 'CA · CS · CMA · BBA',
    desc: 'Learn business by living it. The Deal Room — signature pitching event.',
    details: ['Expert Accounts faculty', 'Industrial visits', 'The Deal Room event', 'CA/CS/CMA pathway'],
  },
]

export default function AcademicsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.academics__title',
        { y: 60, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1, ease: 'power4.out',
          scrollTrigger: { trigger: '.academics__header', start: 'top 80%' },
        }
      )
      gsap.fromTo(
        '.program-row',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: { trigger: '.program-row', start: 'top 85%' },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="academics" ref={sectionRef} className="academics">
      <div className="academics__header">
        <span className="academics__label">02 · Academics</span>
        <h2 className="academics__title">Your Path,<br /><em style={{ fontStyle: 'italic', color: 'var(--terracotta)' }}>Your Stream.</em></h2>
      </div>

      {PROGRAMS.map((p) => (
        <div key={p.num} className="program-row" role="listitem" tabIndex={0}>
          <span className="program-row__num">{p.num}</span>
          <span className="program-row__name">{p.name}</span>
          <span className="program-row__tag">{p.tag}</span>
          <span className="program-row__arrow" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      ))}
    </section>
  )
}
