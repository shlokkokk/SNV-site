'use client'

import { useEffect, useRef } from 'react'
import { useAdmissions } from '@/lib/useAdmissions'

function Star() {
  return (
    <svg className="adm-marquee__star" width="12" height="12" viewBox="0 0 10 10" aria-hidden="true">
      <path d="M5 0 L6.1 3.9 L10 5 L6.1 6.1 L5 10 L3.9 6.1 L0 5 L3.9 3.9 Z" fill="currentColor" />
    </svg>
  )
}

export default function AdmissionsMarquee() {
  const adm = useAdmissions()
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track || !adm.visible) return
    const dur = Math.min(70, Math.max(25, track.scrollWidth / 80))
    track.style.setProperty('--dur', `${dur}s`)
    const io = new IntersectionObserver(([entry]) => {
      track.style.animationPlayState = entry.isIntersecting ? 'running' : 'paused'
    })
    io.observe(track)
    return () => io.disconnect()
  }, [adm.visible, adm.longDate, adm.phoneDisplay])

  if (!adm.visible) return null

  const group = (hidden: boolean) => (
    <span className="adm-marquee__group" aria-hidden={hidden || undefined}>
      <span className="adm-marquee__word">{adm.line1}</span>
      <span className="adm-marquee__sep"><Star /></span>
      <span className="adm-marquee__word">FROM {adm.longDate.toUpperCase()}</span>
      <span className="adm-marquee__sep"><Star /></span>
      <a href={adm.telHref} className="adm-marquee__phone">CALL {adm.phoneDisplay}</a>
      <span className="adm-marquee__sep"><Star /></span>
    </span>
  )

  return (
    <section className="adm-marquee" aria-label="Admissions">
      <p className="sr-only">{adm.a11y}</p>
      <div ref={trackRef} className="adm-marquee__track">
        {group(true)}
        {group(true)}
      </div>
    </section>
  )
}
