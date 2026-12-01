'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function Preloader() {
  const [removed, setRemoved] = useState(false)
  const preloaderRef = useRef<HTMLDivElement>(null)
  const counterRef = useRef<HTMLSpanElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const curtainTopRef = useRef<HTMLDivElement>(null)
  const curtainBottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const counter = { val: 0 }

      // Smooth numeric count-up and progress bar sync
      gsap.to(counter, {
        val: 100,
        duration: 0.95,
        ease: 'power2.inOut',
        onUpdate() {
          const rounded = Math.round(counter.val)
          if (counterRef.current) {
            counterRef.current.textContent = String(rounded).padStart(3, '0')
          }
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${rounded / 100})`
          }
        },
      })

      // Reveal text
      gsap.fromTo(
        '.preloader-text-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: 'power3.out',
          stagger: 0.07,
        }
      )

      // Curtain split wipe
      const tl = gsap.timeline({ delay: 1.0 })

      tl.to('.preloader-content', {
        opacity: 0,
        scale: 0.95,
        duration: 0.25,
        ease: 'power2.in',
      })
      .to(
        curtainTopRef.current,
        {
          yPercent: -100,
          duration: 0.55,
          ease: 'power4.inOut',
        },
        '+=0.03'
      )
      .to(
        curtainBottomRef.current,
        {
          yPercent: 100,
          duration: 0.55,
          ease: 'power4.inOut',
          onComplete: () => {
            setRemoved(true)
          },
        },
        '<'
      )
    })

    return () => ctx.revert()
  }, [])

  if (removed) return null

  return (
    <div
      ref={preloaderRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 99999,
        pointerEvents: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Top and Bottom Curtain Shutter Panels */}
      <div
        ref={curtainTopRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '50%',
          backgroundColor: '#090909',
          zIndex: 10,
        }}
      />
      <div
        ref={curtainBottomRef}
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '50%',
          backgroundColor: '#090909',
          zIndex: 10,
        }}
      />

      {/* Main Content: Strictly Centered */}
      <div
        className="preloader-content"
        style={{
          position: 'relative',
          zIndex: 20,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          width: '100%',
          maxWidth: '90vw',
          margin: 'auto',
          padding: '0 1.5rem',
          userSelect: 'none',
        }}
      >
        {/* Official School Crest — immediately visible so LCP paints with zero render delay */}
        <div style={{ marginBottom: '1.25rem' }}>
          <img
            src="/snv_logo_crest.webp"
            alt="Shree Narayan Vidhyalay"
            width={60}
            height={79}
            fetchPriority="high"
            decoding="sync"
            style={{
              height: 'clamp(3.25rem, 10vw, 5rem)',
              width: 'auto',
              display: 'block',
              margin: '0 auto',
              filter: 'drop-shadow(0 4px 20px rgba(0,0,0,0.8))',
            }}
          />
        </div>

        {/* Eyebrow badge */}
        <div className="preloader-text-reveal" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
          <span style={{ width: '1.5rem', height: '1px', background: 'linear-gradient(to right, transparent, #C8963E)' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'clamp(0.55rem, 1.8vw, 0.68rem)', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(200, 150, 62, 0.8)' }}>
            Vadodara · Est. 51+ Years
          </span>
          <span style={{ width: '1.5rem', height: '1px', background: 'linear-gradient(to left, transparent, #C8963E)' }} />
        </div>

        {/* Heading: Shree Narayan Vidhyalay */}
        <div className="preloader-text-reveal" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', width: '100%' }}>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              fontWeight: 400,
              color: '#F4EDE1',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              margin: '0 0 0.25rem 0',
              textAlign: 'center',
            }}
          >
            SHREE NARAYAN
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.75rem, 4vw, 3rem)',
              fontStyle: 'italic',
              fontWeight: 400,
              color: '#C8963E',
              letterSpacing: '0.02em',
              lineHeight: 1.1,
              margin: 0,
              textAlign: 'center',
            }}
          >
            VIDHYALAY
          </h2>
        </div>

        {/* Center Progress Box */}
        <div className="preloader-text-reveal" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%', maxWidth: '20rem' }}>
          {/* Centered counter */}
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '0.2rem', fontFamily: 'var(--font-mono)', marginBottom: '0.5rem' }}>
            <span
              ref={counterRef}
              style={{
                fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                fontWeight: 300,
                color: '#C8963E',
                letterSpacing: '-0.02em',
              }}
            >
              000
            </span>
            <span style={{ fontSize: '0.75rem', color: 'rgba(200, 150, 62, 0.6)', fontFamily: 'var(--font-mono)' }}>%</span>
          </div>

          {/* Dynamic Fill Progress Bar (GPU-composited scaleX) */}
          <div style={{ width: '100%', maxWidth: '14rem', height: '0.125rem', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '0.5rem', overflow: 'hidden' }}>
            <div
              ref={progressBarRef}
              style={{
                width: '100%',
                height: '100%',
                background: 'linear-gradient(to right, rgba(200, 150, 62, 0.5), #C8963E, #E8B86D)',
                borderRadius: '0.5rem',
                transformOrigin: 'left center',
                transform: 'scaleX(0)',
                willChange: 'transform',
              }}
            />
          </div>
        </div>

      </div>
    </div>
  )
}
