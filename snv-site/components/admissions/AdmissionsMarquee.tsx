'use client'

import { useEffect, useRef } from 'react'
import { useAdmissions } from '@/lib/useAdmissions'

function Book() {
  return (
    <svg
      className="adm-marquee__book"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 7.2C10.1 5.9 7.4 5.3 4.5 5.6V18C7.4 17.7 10.1 18.3 12 19.6" />
      <path d="M12 7.2C13.9 5.9 16.6 5.3 19.5 5.6V18C16.6 17.7 13.9 18.3 12 19.6" />
      <path d="M12 7.2V19.6" />
    </svg>
  )
}

export default function AdmissionsMarquee() {
  const adm = useAdmissions()
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const targetSpeedRef = useRef(1)

  useEffect(() => {
    const track = trackRef.current
    const section = sectionRef.current
    if (!track || !section || !adm.visible) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    let offset = 0
    let speed = 1
    let lastTime = performance.now()
    let rafId = 0
    let inView = true
    const basePxPerSec = 68

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now

      if (inView) {
        // Smoothly ease speed between 1.0 (normal) and 0.2 (hovered/touched) with zero jump
        speed += (targetSpeedRef.current - speed) * Math.min(1, dt * 6)
        const halfWidth = track.scrollWidth / 2
        if (halfWidth > 0) {
          offset = (offset + basePxPerSec * speed * dt) % halfWidth
          track.style.transform = `translate3d(-${offset.toFixed(2)}px, 0, 0)`
        }
      }
      rafId = requestAnimationFrame(tick)
    }

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      if (inView) lastTime = performance.now()
    })
    io.observe(section)

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      io.disconnect()
    }
  }, [adm.visible, adm.status, adm.daysToOpen, adm.longDate, adm.phoneDisplay])

  if (!adm.visible) return null

  const lead =
    adm.status === 'upcoming'
      ? adm.daysToOpen === 1
        ? 'Admissions Open Tomorrow'
        : `Admissions Open In ${adm.daysToOpen} Days`
      : adm.daysToOpen === 0
        ? 'Admissions Open Today'
        : 'Admissions Open'

  const showDate = adm.status === 'upcoming'

  const group = (hidden: boolean) => (
    <span className="adm-marquee__group" aria-hidden={hidden || undefined}>
      <span className="adm-marquee__word">{lead}</span>
      <span className="adm-marquee__sep"><Book /></span>
      {showDate && (
        <>
          <span className="adm-marquee__word adm-marquee__date">{adm.longDate}</span>
          <span className="adm-marquee__sep"><Book /></span>
        </>
      )}
      <a href={adm.telHref} className="adm-marquee__phone">CALL {adm.phoneDisplay}</a>
      <span className="adm-marquee__sep"><Book /></span>
    </span>
  )

  return (
    <section
      ref={sectionRef}
      className="adm-marquee"
      aria-label="Admissions"
      onPointerEnter={() => { targetSpeedRef.current = 0.18 }}
      onPointerLeave={() => { targetSpeedRef.current = 1 }}
    >
      <p className="sr-only">{adm.a11y}</p>
      <div ref={trackRef} className="adm-marquee__track">
        {group(true)}
        {group(true)}
      </div>
    </section>
  )
}
