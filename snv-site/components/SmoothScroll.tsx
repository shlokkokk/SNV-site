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

    // Enable Lenis on desktop pointer devices
    const isDesktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches && window.innerWidth > 768
    if (isDesktop) {
      lenis = new Lenis({
        lerp: 0.09,
        smoothWheel: true,
        touchMultiplier: 0,
      })

      lenis.on('scroll', ScrollTrigger.update)

      const updateLenis = (time: number) => {
        lenis?.raf(time * 1000)
      }

      gsap.ticker.add(updateLenis)
      gsap.ticker.lagSmoothing(0)
    }

    // Global smooth anchor click handler for all devices
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a')
      if (!target) return
      const href = target.getAttribute('href')
      if (href && href.startsWith('#') && href.length > 1) {
        const targetEl = document.querySelector(href)
        if (targetEl) {
          e.preventDefault()
          if (lenis) {
            lenis.scrollTo(targetEl as HTMLElement, {
              duration: 1.4,
              easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            })
          } else {
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }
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
      if (lenis) {
        lenis.destroy()
      }
    }
  }, [])

  return <>{children}</>
}
