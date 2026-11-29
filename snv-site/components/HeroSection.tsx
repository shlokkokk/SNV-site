'use client'

import { useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SplitType from 'split-type'

gsap.registerPlugin(ScrollTrigger)

// Load 3D canvas only on client, never SSR (WebGL needs window)
const HeroParticles = dynamic(() => import('./HeroParticles'), { ssr: false })

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef   = useRef<HTMLHeadingElement>(null)
  const eyebrowRef = useRef<HTMLSpanElement>(null)
  const subRef     = useRef<HTMLParagraphElement>(null)
  const ctaRef     = useRef<HTMLAnchorElement>(null)
  const isMobile   = typeof window !== 'undefined' && !window.matchMedia('(hover: hover)').matches

  useEffect(() => {
    if (!titleRef.current) return

    const split = new SplitType(titleRef.current, { types: 'lines,words' })

    const ctx = gsap.context(() => {
      // Direct entrance animation
      const tl = gsap.timeline({ delay: 0.5 })

      tl.fromTo(
        eyebrowRef.current,
        { y: '100%', opacity: 0 },
        { y: '0%', opacity: 1, duration: 0.8, ease: 'power4.out' }
      )
      .fromTo(
        split.words,
        { y: '110%', opacity: 0 },
        {
          y: '0%',
          opacity: 1,
          duration: 1,
          ease: 'power4.out',
          stagger: 0.06,
        },
        '-=0.5'
      )
      .fromTo(
        subRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
        '-=0.6'
      )
      .fromTo(
        '.hero__adm-tag',
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
        '-=0.5'
      )
      .fromTo(
        ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
        '-=0.5'
      )

      // Parallax on scroll (gentle on mobile so text never drifts into 3D emblem)
      const isMobile = window.innerWidth <= 768
      gsap.to('.hero__content', {
        y: isMobile ? -24 : -80,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)

    return () => {
      ctx.revert()
      split.revert()
    }
  }, [])

  return (
    <section id="hero" ref={sectionRef} className="hero">
      {/* 3D Celestial Armillary Canvas — Dynamically calibrated for all screens */}
      <div className="hero__canvas" aria-hidden="true">
        <HeroParticles />
      </div>

      {/* Mobile-only Swiss Architectural Framing (completely hidden on desktop) */}
      <div className="hero__mobile-meta" aria-hidden="true">
        <span>EST. 1974</span>
        <span>22.30° N · 73.18° E</span>
        <span>VADODARA</span>
      </div>

      <div className="hero__mobile-reticle" aria-hidden="true">
        <span className="reticle-corner reticle-corner--tl" />
        <span className="reticle-corner reticle-corner--tr" />
        <span className="reticle-corner reticle-corner--bl" />
        <span className="reticle-corner reticle-corner--br" />
        <span className="reticle-axis reticle-axis--h" />
        <span className="reticle-axis reticle-axis--v" />
      </div>

      <div className="hero__content">
        <span ref={eyebrowRef} className="hero__eyebrow" style={{ opacity: 0 }}>
          Waghodia Road, Vadodara · English Medium
        </span>

        <h1 ref={titleRef} className="hero__title">
          Big Dreams<br />
          Need Personal<br />
          <span className="accent">Attention.</span>
        </h1>

        <p ref={subRef} className="hero__sub" style={{ opacity: 0 }}>
          Nursery to Std 12 · Science · Commerce · Arts
        </p>

        {/* Dynamic Editorial Admissions Callout inside Hero */}
        <div className="hero__adm-tag" style={{ opacity: 0 }}>
          <span className="hero__adm-dot" />
          <span className="hero__adm-text">Admissions Open From 1st Dec 2026 · Call 95375 75959</span>
        </div>

        <a
          ref={ctaRef}
          href="#academics"
          className="hero__cta"
          style={{ opacity: 0 }}
        >
          Explore the School
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </section>
  )
}
