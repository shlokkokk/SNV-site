'use client'

import { useEffect, type ReactNode } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Force browser to always start at the very top (Hero) on fresh load or reload
    if (typeof window !== 'undefined') {
      if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual'
      }
      window.scrollTo(0, 0)
    }

    let lenis: Lenis | null = null

    // Enable Lenis on desktop devices
    let updateLenis: ((time: number) => void) | null = null
    const isDesktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches && window.innerWidth > 768
    if (isDesktop) {
      lenis = new Lenis({
        lerp: 0.052,
        wheelMultiplier: 0.85,
        smoothWheel: true,
        touchMultiplier: 0,
      })

      lenis.on('scroll', ScrollTrigger.update)

      updateLenis = (time: number) => {
        lenis?.raf(time * 1000)
      }

      gsap.ticker.add(updateLenis)
      gsap.ticker.lagSmoothing(0)
    }

    // Buttery-smooth easing scroll function for mobile & fallback
    const smoothScrollToTarget = (targetEl: HTMLElement, duration = 1200) => {
      const navOffset = window.innerWidth <= 768 ? 64 : 80
      const startY = window.pageYOffset || document.documentElement.scrollTop
      const targetY = targetEl.getBoundingClientRect().top + startY - navOffset
      const diff = targetY - startY
      if (Math.abs(diff) < 2) return

      let startTime: number | null = null
      // Quintic ease out for a luxurious, gliding decel
      const easeOutQuint = (t: number) => 1 - Math.pow(1 - t, 5)

      const step = (now: number) => {
        if (!startTime) startTime = now
        const elapsed = now - startTime
        const progress = Math.min(elapsed / duration, 1)
        const eased = easeOutQuint(progress)
        window.scrollTo(0, startY + diff * eased)
        if (progress < 1) {
          requestAnimationFrame(step)
        }
      }
      requestAnimationFrame(step)
    }

    // Global smooth anchor click handler for all devices (Explore button, nav links, etc.)
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a')
      if (!target) return
      const href = target.getAttribute('href')
      if (href && href.startsWith('#') && href.length > 1) {
        const targetEl = document.querySelector(href) as HTMLElement | null
        if (targetEl) {
          e.preventDefault()
          if (lenis) {
            lenis.scrollTo(targetEl, {
              offset: window.innerWidth <= 768 ? -64 : -80,
              duration: 1.65,
              easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            })
          } else {
            smoothScrollToTarget(targetEl, 1350)
          }
          try {
            history.pushState(null, '', href)
          } catch {}
        }
      }
    }

    document.addEventListener('click', handleAnchorClick)

    // Ensure ScrollTrigger recalculates after fonts & layout settle
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh())
    }

    return () => {
      document.removeEventListener('click', handleAnchorClick)
      window.removeEventListener('load', onLoad)
      if (updateLenis) {
        gsap.ticker.remove(updateLenis)
      }
      if (lenis) {
        lenis.destroy()
      }
    }
  }, [])

  return <>{children}</>
}
