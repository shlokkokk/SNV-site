'use client'

import { useEffect, type ReactNode } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Skip smooth scroll on touch / mobile devices so native 120fps touch scroll is untouched
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || window.innerWidth <= 768) {
      return
    }

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      touchMultiplier: 0,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(updateLenis)
    gsap.ticker.lagSmoothing(0)

    // Ensure ScrollTrigger recalculates after fonts & layout settle
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh())
    }

    return () => {
      window.removeEventListener('load', onLoad)
      gsap.ticker.remove(updateLenis)
      lenis.destroy()
    }
  }, [])

  return <>{children}</>
}
