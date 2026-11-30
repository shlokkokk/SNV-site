'use client'

import { useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SplitType from 'split-type'
import { useAdmissions } from '@/lib/useAdmissions'

gsap.registerPlugin(ScrollTrigger)

const HeroParticles = dynamic(() => import('./HeroParticles'), { ssr: false })
const HeroCallTag = dynamic(() => import('./admissions/HeroCallTag'), { ssr: false })

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef   = useRef<HTMLHeadingElement>(null)
  const eyebrowRef = useRef<HTMLSpanElement>(null)
  const subRef     = useRef<HTMLParagraphElement>(null)
  const ctaRef     = useRef<HTMLDivElement>(null)
  const fitRef     = useRef<HTMLDivElement>(null)
  const adm = useAdmissions()
  const notice = adm.visible ? { line1: adm.line1, line2: adm.line2 } : null

  useEffect(() => {
    if (!titleRef.current) return

    let split: SplitType | null = null
    let ctx: gsap.Context | null = null

    const initAnimation = () => {
      if (!titleRef.current || !sectionRef.current) return
      split = new SplitType(titleRef.current, { types: 'lines,words' })

      ctx = gsap.context(() => {
        const tl = gsap.timeline({ delay: 0.15 })

        tl.fromTo(
          eyebrowRef.current,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power4.out' }
        )
        .fromTo(
          split!.words,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power4.out',
            stagger: 0.05,
          },
          '-=0.45'
        )
        .fromTo(
          subRef.current,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out' },
          '-=0.5'
        )
        .fromTo(
          ctaRef.current,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out' },
          '-=0.45'
        )

        // Parallax on scroll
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
    }

    if (document.fonts?.ready) {
      document.fonts.ready.then(initAnimation)
    } else {
      initAnimation()
    }

    return () => {
      ctx?.revert()
      split?.revert()
    }
  }, [])

  return (
    <section id="hero" ref={sectionRef} className="hero">
      {/* Background ambient lighting */}
      <div className="hero__glow" aria-hidden="true" />

      {/* 3D GPU Particle Sculpture Canvas */}
      <div className="hero__canvas" aria-hidden="true">
        <HeroParticles fitRef={fitRef} notice={notice} />
      </div>

      <div className="hero__stage">
        <div className="hero__logo-target" ref={fitRef} aria-hidden="true" />
        <HeroCallTag />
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

        <div ref={ctaRef} className="hero__action-row" style={{ opacity: 0 }}>
          <a
            href="#academics"
            className="hero__cta"
          >
            Explore the School
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>

          {/* Early Bird Admission Discount tag */}
          <a href="#admissions-announcement" className="hero__early-bird-tag">
            <span className="hero__early-bird-star" aria-hidden="true">◆</span>
            <span className="hero__early-bird-badge">
              <span className="hide-mobile">Early Bird Discount</span>
              <span className="show-mobile">Admissions Open &apos;27</span>
            </span>
            <span className="hero__early-bird-scope">
              <span className="hide-mobile">Nursery – Std 5 · Till 31 Dec</span>
              <span className="show-mobile">Early Bird Discount · Till 31 Dec</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
