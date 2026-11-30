'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { value: '51+', label: 'Years of Combined Educational Legacy' },
  { value: '20',  label: 'Max Students per Class (Std 1–8)' },
  { value: '25',  label: 'Max Students per Class (Std 9–12)' },
  { value: '360°', label: 'Holistic Student Development' },
]

const MISSION_ITEMS = [
  'Strong basics through expert, concept-based teaching',
  'Personal care and regular assessment for every child',
  'Sports, activities and values alongside academics',
  'A clear path from school to higher education and careers',
]

const LEADERS = [
  {
    role: 'Managing Trustee',
    name: 'R. C. Patel',
    note: 'Gen. Sec.: Rajya Shala Sanchalak Mahamandal · Pres.: Shaher Sanchalak Mandal · Ex-Senate: MSU',
  },
  {
    role: 'Managing Trustee',
    name: 'N. I. Patel',
    note: 'Trustee: Shri Saraswat Trust · Pres.: Memorial & Rugved Trusts · VP: Vadodara Jilla Sanchalak Sangh',
  },
  {
    role: 'Principal',
    name: 'Parmar Jitendrakumar',
    note: 'Leading Secondary & Higher Secondary sections since 2011',
  },
  {
    role: 'Principal (Granted)',
    name: 'Shah Dharmeshkumar',
    note: 'Guiding every child with care, focus and personal attention',
  },
]

const SLIDE_TITLES = ['Vision', 'Mission', 'By The Numbers', 'Leadership']

export default function LegacySection() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const trackRef   = useRef<HTMLDivElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const wrapper = wrapperRef.current
    const track = trackRef.current
    if (!wrapper || !track) return

    const mm = gsap.matchMedia()

    // ─── DESKTOP: Smooth Horizontal Pinned Scroll ──────────────────────────
    mm.add('(min-width: 769px)', () => {
      const getScrollAmount = () => Math.max(0, track.scrollWidth - wrapper.clientWidth)

      const scrollTween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrapper,
          start: 'top top',
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.1,
          fastScrollEnd: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`
            }
            const idx = Math.min(3, Math.floor(self.progress * 3.99))
            setActiveSlide(idx)
          },
        },
      })

      // Trigger stat counters right as Panel 03 slides into view horizontally
      const counters = wrapper.querySelectorAll('.stat-counter')
      counters.forEach((el) => {
        const target = parseFloat(el.getAttribute('data-target') || '0')
        if (isNaN(target)) return
        const obj = { val: 0 }
        gsap.to(obj, {
          val: target,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            containerAnimation: scrollTween,
            start: 'left 85%',
            once: true,
          },
          onUpdate() {
            el.textContent = Math.round(obj.val).toString()
          },
        })
      })

      return () => {
        gsap.set(track, { clearProps: 'transform' })
      }
    })

    // ─── MOBILE: Native Sticky Layered Deck (Zero pin-jacking glitches) ───
    mm.add('(max-width: 768px)', () => {
      gsap.set(track, { clearProps: 'transform' })

      const counters = wrapper.querySelectorAll('.stat-counter')
      counters.forEach((el) => {
        const target = parseFloat(el.getAttribute('data-target') || '0')
        if (isNaN(target)) return
        const obj = { val: 0 }
        gsap.to(obj, {
          val: target,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
          onUpdate() {
            el.textContent = Math.round(obj.val).toString()
          },
        })
      })
    })

    // Refresh after fonts settle to guarantee accurate pin distances
    const timer = setTimeout(() => ScrollTrigger.refresh(), 400)

    return () => {
      clearTimeout(timer)
      mm.revert()
    }
  }, [])

  return (
    <section ref={wrapperRef} className="legacy-wrapper" aria-label="Institutional Legacy">
      <div className="legacy-sticky">
        <div ref={trackRef} className="legacy-track">
          {/* Panel 01 — Vision */}
          <div className="legacy-panel legacy-panel--cream legacy-panel--1">
            <div className="legacy-panel__inner legacy-panel__inner--narrow">
              <div className="legacy-panel__meta">
                <span className="legacy-panel__number">01 · VISION</span>
                <span className="legacy-panel__counter">01 / 04</span>
              </div>
              <blockquote className="legacy-panel__quote">
                To raise <em>confident, capable</em> and value-driven young minds who are ready for the world.
              </blockquote>
              <p className="legacy-panel__caption">
                Shree Narayan Vidhyalay, Waghodia Road, Vadodara.<br />
                English-medium · Nursery to Std 12.
              </p>
            </div>
          </div>

          {/* Panel 02 — Mission */}
          <div className="legacy-panel legacy-panel--dark legacy-panel--2">
            <div className="legacy-panel__inner legacy-panel__inner--narrow">
              <div className="legacy-panel__meta">
                <span className="legacy-panel__number">02 · MISSION</span>
                <span className="legacy-panel__counter">02 / 04</span>
              </div>
              <div className="legacy-mission-list">
                {MISSION_ITEMS.map((item, i) => (
                  <div key={i} className="legacy-mission-item">
                    <span className="legacy-mission-item__num">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <p className="legacy-mission-item__text">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Panel 03 — Numbers */}
          <div className="legacy-panel legacy-panel--gold legacy-panel--3">
            <div className="legacy-panel__inner">
              <div className="legacy-panel__meta">
                <span className="legacy-panel__number">03 · BY THE NUMBERS</span>
                <span className="legacy-panel__counter">03 / 04</span>
              </div>
              <div className="legacy-stats">
                {STATS.map((s) => {
                  const numericPart = parseFloat(s.value)
                  const hasNum = !isNaN(numericPart)
                  return (
                    <div key={s.label} className="legacy-stat-card">
                      <div className="legacy-stat__value">
                        {hasNum ? (
                          <>
                            <span className="stat-counter" data-target={numericPart}>
                              {numericPart}
                            </span>
                            {s.value.replace(String(numericPart), '')}
                          </>
                        ) : (
                          s.value
                        )}
                      </div>
                      <div className="legacy-stat__label">{s.label}</div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Panel 04 — Leadership */}
          <div className="legacy-panel legacy-panel--cream legacy-panel--4">
            <div className="legacy-panel__inner" style={{ maxWidth: 'min(61.25rem, 92vw)' }}>
              <div className="legacy-panel__meta">
                <span className="legacy-panel__number legacy-panel__number--terracotta">04 · LEADERSHIP</span>
                <span className="legacy-panel__counter legacy-panel__counter--dark">04 / 04</span>
              </div>
              <h2 className="legacy-leadership__title">
                A team built on <em>decades of expertise.</em>
              </h2>
              <div className="legacy-leaders-list">
                {LEADERS.map((l) => (
                  <div key={l.name} className="legacy-leader-row">
                    <span className="legacy-leader-row__role">{l.role}</span>
                    <span className="legacy-leader-row__name">{l.name}</span>
                    <span className="legacy-leader-row__note">{l.note}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Sleek Horizontal Progress HUD */}
        <div className="legacy-progress-hud" aria-hidden="true">
          <div className="legacy-progress-hud__labels">
            {SLIDE_TITLES.map((title, idx) => (
              <span
                key={title}
                className={`legacy-progress-hud__item${activeSlide === idx ? ' is-active' : ''}`}
              >
                {String(idx + 1).padStart(2, '0')} · {title}
              </span>
            ))}
          </div>
          <div className="legacy-progress-hud__track">
            <div ref={progressBarRef} className="legacy-progress-hud__fill" />
          </div>
        </div>
      </div>
    </section>
  )
}
