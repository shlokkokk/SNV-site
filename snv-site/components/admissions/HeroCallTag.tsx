'use client'

import { useEffect, useState } from 'react'
import { useAdmissions } from '@/lib/useAdmissions'

export default function HeroCallTag() {
  const adm = useAdmissions()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const id = window.setTimeout(() => setCopied(false), 1400)
    return () => window.clearTimeout(id)
  }, [copied])

  if (!adm.visible) return null

  return (
    <div className="hero-calltag-wrap">
      {/* One-shot particle burst — fires as text coalesces, cool silver-blue */}
      <div className="hero-calltag-burst" aria-hidden="true" />

      {/* Two orbiting particle rings — outer + inner, counter-rotating */}
      <div className="hero-calltag-ring" aria-hidden="true" />
      <div className="hero-calltag-ring hero-calltag-ring--b" aria-hidden="true" />

      {/* Main call number */}
      <a
        className="hero-calltag"
        href={adm.telHref}
        aria-label={`Call us for admissions on ${adm.phoneDisplay}`}
        onClick={() => {
          if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
          navigator.clipboard?.writeText(adm.phoneDisplay).then(
            () => setCopied(true),
            () => undefined
          )
        }}
      >
        <span className="hero-calltag__rule" aria-hidden="true" />
        <span className="hero-calltag__copy">
          <span className="hero-calltag__label">Call for admissions</span>
          <span className="hero-calltag__num">{copied ? 'Copied ✓' : adm.phoneDisplay}</span>
        </span>
      </a>

      {/* Sub-info: session info + early bird discount — cleanly stacked, centered */}
      <div className="hero-calltag__sub">
        <span className="hero-calltag__rel">
          {adm.relative === 'Opens tomorrow' ? 'Academic Year 2027–28' : adm.relative}
        </span>
        <div className="hero-calltag__early-bird">
          <span className="hero-calltag__eb-star" aria-hidden="true">◆</span>
          <span className="hero-calltag__eb-text">Early Bird Discount · Nursery – Std 5 · Till 31 Dec</span>
        </div>
      </div>
    </div>
  )
}
