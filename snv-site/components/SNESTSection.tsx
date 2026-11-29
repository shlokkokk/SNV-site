'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// SCOREX 2027 test date: 3rd January 2027 (from latest brochure)
const TEST_DATE = new Date('2027-01-03T09:00:00+05:30')

function getTimeLeft() {
  const now = new Date()
  const diff = TEST_DATE.getTime() - now.getTime()
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  return {
    days:    Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours:   Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60)) / (1000 * 60)),
    seconds: Math.floor((diff % (1000 * 60)) / 1000),
  }
}

const STEPS = [
  { num: '01', title: 'Take SCOREX 2027', desc: 'Appear on 3rd January 2027 for Std 6 to 8, Std 9, and Std 11 Science & Commerce.' },
  { num: '02', title: 'Earn Your Scholarship', desc: 'The higher your score, the more you save — up to 100% scholarship on school fees.' },
  { num: '03', title: 'Surprise Joining Benefit', desc: 'Top 5 rank holders in each class receive an exclusive joining benefit upon admission.' },
]

export default function SNESTSection() {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    setTime(getTimeLeft())
    const timer = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.snest__countdown .countdown-unit',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1,
          duration: 0.8, ease: 'power3.out', stagger: 0.1,
          scrollTrigger: { trigger: '.snest__countdown', start: 'top 80%' },
        }
      )
      gsap.fromTo(
        '.snest__step',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1,
          duration: 0.7, ease: 'power3.out', stagger: 0.12,
          scrollTrigger: { trigger: '.snest__steps', start: 'top 80%' },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const pad = (n: number) => String(n).padStart(2, '0')

  return (
    <section id="scholarship" ref={sectionRef} className="snest">
      <span className="snest__label">04 · SCOREX 2027 Scholarship Test</span>

      <h2 className="snest__title">
        Up to 100%<br />Scholarship on School Fees.
      </h2>

      <p className="snest__sub">
        SCOREX 2027 — Shree Narayan Entrance &amp; Scholarship Test.<br />
        Open for Std 6–8, Std 9, and Std 11 (Science &amp; Commerce). Test Date: <strong>3rd January 2027</strong>.
      </p>

      {/* Live countdown */}
      <div className="snest__countdown">
        {[
          { value: pad(time.days),    label: 'Days' },
          { value: pad(time.hours),   label: 'Hours' },
          { value: pad(time.minutes), label: 'Minutes' },
          { value: pad(time.seconds), label: 'Seconds' },
        ].map((u) => (
          <div className="countdown-unit" key={u.label}>
            <span className="countdown-unit__value">{u.value}</span>
            <span className="countdown-unit__label">{u.label}</span>
          </div>
        ))}
      </div>

      {/* Steps */}
      <div className="snest__steps">
        {STEPS.map((s) => (
          <div key={s.num} className="snest__step">
            <span className="snest__step__num">{s.num}</span>
            <h3 className="snest__step__title">{s.title}</h3>
            <p className="snest__step__desc">{s.desc}</p>
          </div>
        ))}
      </div>

      <a
        href="https://wa.me/919537575959?text=Hi%2C%20I%20want%20to%20register%20for%20SCOREX%202027"
        target="_blank"
        rel="noopener noreferrer"
        className="snest__cta"
      >
        Register for SCOREX 2027
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </section>
  )
}
