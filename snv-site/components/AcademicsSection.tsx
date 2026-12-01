'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PROGRAMS = [
  {
    num: '01',
    name: 'Nursery & KG',
    tag: 'Early Years · AC Classrooms',
    desc: 'Joyful, play-based learning and English from day one. Digital boards and gentle guidance so children settle in with confidence.',
    details: ['Learning through play & storytelling', 'English immersion from day one', 'Early numbers & pre-reading', '◆ Early Bird Discount till 31 Dec'],
  },
  {
    num: '02',
    name: 'Std 1 to 8',
    tag: 'Foundation · Max 20 / Class',
    desc: 'Maximum 20 students per class. Std 1–5 enjoy a lighter day (home on time). Std 6–8 follow two-session teaching with extra practice.',
    details: ['Std 1–5: lighter day, home on time', 'Std 6–8: two-session concept mastery', '◆ Early Bird Discount (Std 1–5 till 31 Dec)', 'Government approval applied (see note)'],
  },
  {
    num: '03',
    name: 'Std 9 & 10',
    tag: 'Board Prep · Max 25 / Class',
    desc: 'Complete under one roof without extra tuition. Session 1 (7:30–12:30), Session 2 (1:00–2:30), Remedial (2:45–5:00). In-house board study material provided.',
    details: ['Chapter tests after every topic', 'Complete printed notes & worksheets', 'Fixed test planner & remedial support', 'Evening free for sports & skills'],
  },
  {
    num: '04',
    name: 'Std 11–12 Science',
    tag: 'JEE · NEET · GUJCET · Boards',
    desc: 'Group A (Maths) & Group B (Biology). Full board syllabus plus JEE and NEET preparation integrated into school hours with Physics, Chem & Biology labs.',
    details: ['Group A: JEE Main, Advanced & GUJCET', 'Group B: NEET & Life Sciences', 'In-house formula sheets & mock tests', 'Dedicated remedial doubt-solving'],
  },
  {
    num: '05',
    name: 'Std 11–12 Commerce',
    tag: 'CA · CS · CMA · IPMAT · BBA',
    desc: 'Learn business by living it. CA Foundation, BBA/IPMAT & CUET preparation integrated alongside Std 11. Signature "The Deal Room" startup showcase.',
    details: ['The Deal Room investor pitch showcase', 'Industrial visits & business quizzes', 'Accounts practice sets & case studies', 'Guidance for CA, CS, CMA & BBA'],
  },
  {
    num: '06',
    name: 'Std 11–12 Arts',
    tag: 'Humanities & Competitive Exams',
    desc: 'Empowering humanities stream with personalized mentoring, critical thinking, and structured roadmaps for civil services, law, and creative careers.',
    details: ['Civil services & law foundation', 'Personalized career roadmap guidance', 'Critical thinking, debate & communication', 'Dedicated faculty mentorship'],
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

      <div role="list">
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
      </div>

      {/* Statutory Government Approval Transparency Note */}
      <div className="academics__disclaimer">
        <p>
          <strong>Std 1 to 8:</strong> We have applied for government approval and are confident of receiving it before the new session begins. Classes start subject to approval.
        </p>
      </div>
    </section>
  )
}
