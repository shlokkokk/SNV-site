'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { ADMISSIONS } from '@/lib/admissions'
import { useAdmissions } from '@/lib/useAdmissions'

const LS_PEEKED = 'snv-adm-peeked'
const LS_DISMISS = 'snv-adm-dismissed'

function readDismissed() {
  try {
    const raw = localStorage.getItem(LS_DISMISS)
    if (!raw) return false
    const data = JSON.parse(raw) as { key?: string; until?: number }
    return data.key === ADMISSIONS.openDate && typeof data.until === 'number' && data.until > Date.now()
  } catch {
    return false
  }
}

export default function AdmissionsTab({ hideOnRoutes = ['/admissions'] }: { hideOnRoutes?: string[] }) {
  const adm = useAdmissions()
  const pathname = usePathname()
  const rootRef = useRef<HTMLDivElement>(null)
  const sliverRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const [open, setOpen] = useState(false)
  const [show, setShow] = useState(false)
  const [slide, setSlide] = useState(false)
  const [peek, setPeek] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const [morphing, setMorphing] = useState(false)
  const [inHero, setInHero] = useState(true)
  const [inMarquee, setInMarquee] = useState(false)
  const [inHideZone, setInHideZone] = useState(false)
  const [shortLandscape, setShortLandscape] = useState(false)

  const routeHidden = hideOnRoutes.some((route) => pathname === route || pathname.startsWith(`${route}/`))

  const close = useCallback(() => {
    setOpen(false)
    sliverRef.current?.focus()
  }, [])

  useEffect(() => {
    setDismissed(readDismissed())
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(max-height: 32rem) and (orientation: landscape)')
    const sync = () => setShortLandscape(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const id = window.setTimeout(() => setShow(true), 6000)
    return () => window.clearTimeout(id)
  }, [])

  useEffect(() => {
    if (!show || dismissed) return
    let peeked = false
    try {
      peeked = localStorage.getItem(LS_PEEKED) === '1'
    } catch {
      peeked = false
    }
    if (peeked || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setPeek(true)
    try {
      localStorage.setItem(LS_PEEKED, '1')
    } catch {
      /* ignore */
    }
    const id = window.setTimeout(() => setPeek(false), 1200)
    return () => window.clearTimeout(id)
  }, [show, dismissed])

  useEffect(() => {
    const onMorph = (e: Event) => {
      const active = Boolean((e as CustomEvent<{ active?: boolean }>).detail?.active)
      setMorphing(active)
      if (active) setOpen(false)
    }
    window.addEventListener('admissions:morph', onMorph)
    return () => window.removeEventListener('admissions:morph', onMorph)
  }, [])

  useEffect(() => {
    const hero = document.getElementById('hero')
    const marquee = document.querySelector('.adm-marquee')
    const zones = Array.from(document.querySelectorAll('[data-admissions-hide]'))
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === hero) setInHero(entry.intersectionRatio > 0.5)
          else if (entry.target === marquee) setInMarquee(entry.isIntersecting)
        }
        const hiding = zones.some((node) => {
          const hit = entries.find((entry) => entry.target === node)
          if (!hit) return node.getBoundingClientRect().top < window.innerHeight * 0.72 && node.getBoundingClientRect().bottom > 80
          return hit.isIntersecting
        })
        if (entries.some((entry) => zones.includes(entry.target))) setInHideZone(hiding)
      },
      { threshold: [0, 0.5, 0.75] }
    )
    if (hero) io.observe(hero)
    if (marquee) io.observe(marquee)
    zones.forEach((node) => io.observe(node))
    return () => io.disconnect()
  }, [adm.visible])

  useEffect(() => {
    let lastY = window.scrollY
    let down = 0
    let frame = 0
    let stopTimer = 0
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        const y = window.scrollY
        const dy = y - lastY
        lastY = y
        if (dy > 0) {
          down += dy
          if (down > 80) setSlide(true)
        } else if (dy < 0) {
          down = 0
          setSlide(false)
        }
        window.clearTimeout(stopTimer)
        stopTimer = window.setTimeout(() => {
          down = 0
          setSlide(false)
        }, 1200)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.cancelAnimationFrame(frame)
      window.clearTimeout(stopTimer)
    }
  }, [])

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

  if (!adm.visible || dismissed || routeHidden || shortLandscape) return null

  const suppressed = morphing || inHero || inMarquee || inHideZone

  const dismiss = () => {
    try {
      localStorage.setItem(
        LS_DISMISS,
        JSON.stringify({ key: ADMISSIONS.openDate, until: Date.now() + 7 * 86400000 })
      )
    } catch {
      /* ignore */
    }
    setDismissed(true)
    setOpen(false)
  }

  return (
    <div
      ref={rootRef}
      aria-hidden={!open && (!show || suppressed || slide)}
      inert={!open && (!show || suppressed || slide) ? true : undefined}
      className={[
        'adm-tab',
        show && !suppressed ? 'adm-tab--visible' : '',
        slide || suppressed ? 'adm-tab--hidden' : '',
        open ? 'adm-tab--open' : '',
        peek && !open ? 'adm-tab--peek' : '',
      ].filter(Boolean).join(' ')}
    >
      <div className="adm-tab__card" role="dialog" aria-label="Admissions" aria-hidden={!open}>
        <button ref={closeRef} className="adm-tab__close" type="button" onClick={close} aria-label="Close">
          <span aria-hidden="true">✕</span>
        </button>
        <span className="adm-tab__card-eyebrow">{adm.line1}</span>
        <span className="adm-tab__card-date">{adm.line2}</span>
        {adm.relative ? <span className="adm-tab__card-rel">{adm.relative}</span> : null}
        <a className="adm-tab__call" href={adm.telHref} onClick={close}>
          Call {adm.phoneDisplay}
        </a>
        <a className="adm-tab__enquire" href="#contact" onClick={close}>
          Enquire online
        </a>
        <button className="adm-tab__dismiss" type="button" onClick={dismiss}>
          Hide for 7 days
        </button>
      </div>

      <button
        ref={sliverRef}
        className="adm-tab__sliver"
        type="button"
        aria-expanded={open}
        aria-label="Admissions information"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="adm-tab__label">Admissions Open</span>
      </button>
    </div>
  )
}
