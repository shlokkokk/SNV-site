'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { useAdmissions } from '@/lib/useAdmissions'

const WA_LINK = 'https://wa.me/919537575959?text=Hi%2C%20I%20want%20to%20enquire%20about%20admissions%20at%20Shree%20Narayan%20Vidhyalay'

export default function AdmissionsTab({ hideOnRoutes = ['/admissions'] }: { hideOnRoutes?: string[] }) {
  const adm = useAdmissions()
  const pathname = usePathname()
  const rootRef = useRef<HTMLDivElement>(null)
  const sliverRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const [open, setOpen] = useState(false)
  const [inHero, setInHero] = useState(true)

  const routeHidden = hideOnRoutes.some((route) => pathname === route || pathname.startsWith(`${route}/`))

  const close = useCallback(() => {
    setOpen(false)
    sliverRef.current?.focus()
  }, [])

  // Only show the edge tab once scrolled past the hero section
  useEffect(() => {
    const hero = document.getElementById('hero')
    if (!hero) {
      setInHero(false)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        setInHero(entry.isIntersecting && entry.intersectionRatio > 0.3)
      },
      { threshold: [0, 0.3, 0.5] }
    )
    io.observe(hero)
    return () => io.disconnect()
  }, [])

  // Keyboard (Esc) and click-outside handling
  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close()
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open, close])

  if (!adm.visible || routeHidden) return null

  // Tab is visible whenever we're past the hero
  const isTabVisible = !inHero

  return (
    <div
      ref={rootRef}
      className={[
        'adm-docket',
        isTabVisible ? 'adm-docket--visible' : '',
        open ? 'adm-docket--open' : '',
      ].filter(Boolean).join(' ')}
      aria-label="Admissions quick access"
    >
      {/* Expanded Architectural Docket Flyout */}
      <div className="adm-docket__card" role="dialog" aria-label="Admissions Docket" aria-hidden={!open}>
        <button ref={closeRef} className="adm-docket__close" type="button" onClick={close} aria-label="Close admissions docket">
          <span aria-hidden="true">✕</span>
        </button>

        <div className="adm-docket__header">
          <div className="adm-docket__kicker">
            <span className="adm-docket__kicker-diamond" aria-hidden="true">◆</span>
            <span>OFFICIAL ADMISSIONS 2027–28</span>
          </div>

          <h3 className="adm-docket__title">{adm.line1}</h3>
          <p className="adm-docket__date">{adm.line2}</p>
          {adm.relative ? <span className="adm-docket__rel">{adm.relative}</span> : null}
        </div>

        {/* Early Bird Feature Box */}
        <div className="adm-docket__early-bird">
          <div className="adm-docket__eb-badge">
            <span className="adm-docket__eb-star">★</span>
            <span>EARLY BIRD BENEFIT</span>
          </div>
          <p className="adm-docket__eb-text">
            Special fee discount for <strong>Nursery to Std 5</strong> valid till <strong>31st December 2026</strong>.
          </p>
        </div>

        <div className="adm-docket__actions">
          <a className="adm-docket__btn adm-docket__btn--primary" href={adm.telHref} onClick={close}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>[ Call {adm.phoneDisplay} ]</span>
          </a>

          <a className="adm-docket__btn adm-docket__btn--ghost" href={WA_LINK} target="_blank" rel="noopener noreferrer" onClick={close}>
            <span>WhatsApp Enquiry</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      {/* Docked Architectural Brass Ribbon/Tab */}
      <button
        ref={sliverRef}
        className="adm-docket__ribbon"
        type="button"
        aria-expanded={open}
        aria-label="Toggle Admissions Docket"
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="adm-docket__ribbon-diamond" aria-hidden="true">◆</span>
        <span className="adm-docket__ribbon-text">ADMISSIONS &apos;27</span>
      </button>
    </div>
  )
}
