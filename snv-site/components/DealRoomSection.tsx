'use client'

import { useRef, useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const DealRoom3DClient = dynamic(() => import('./DealRoomBookCanvas'), { ssr: false })

const PILLARS = [
  { num: '01', word: 'Plan',     desc: 'Business model & strategy' },
  { num: '02', word: 'Price',    desc: 'Financials & valuation' },
  { num: '03', word: 'Present',  desc: 'Pitch to a live panel' },
  { num: '04', word: 'Persuade', desc: 'Win investor support' },
]

export default function DealRoomSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [show3D, setShow3D] = useState(false)

  useEffect(() => {
    // Only mount 3D Open Book on desktop where it has open stage space; keeps mobile instant
    if (window.innerWidth <= 768) return
    const el = sectionRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow3D(true)
          io.disconnect()
        }
      },
      { rootMargin: '600px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.dealroom__pillar',
        { x: -30, opacity: 0 },
        {
          x: 0, opacity: 1,
          duration: 0.6, ease: 'power3.out', stagger: 0.1,
          scrollTrigger: { trigger: '.dealroom__pillars', start: 'top 80%' },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="dealroom">
      <div className="dealroom__canvas-bg">
        {show3D ? <DealRoom3DClient /> : null}
      </div>

      <div className="dealroom__content">
        <div>
          <span className="dealroom__label">06 · Commerce · Signature Event</span>
          <h2 className="dealroom__title">
            The <em>Deal Room</em>
          </h2>
          <p className="dealroom__desc">
            Step into the room where ideas meet investors. Pitch your business idea to a panel,
            defend your numbers and win their support. The skills every successful business leader needs.
          </p>

          <div className="dealroom__pillars">
            {PILLARS.map((p) => (
              <div key={p.num} className="dealroom__pillar">
                <span className="dealroom__pillar__num">{p.num}</span>
                <span className="dealroom__pillar__word">{p.word}</span>
                <span className="dealroom__pillar__desc">{p.desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right side: quote floating over the 3D canvas */}
        <div className="dealroom__quote-wrap">
          <p className="dealroom__quote">
            &ldquo;Future Business Leaders<br />Need Personal Attention.&rdquo;
          </p>
        </div>
      </div>
    </section>
  )
}
