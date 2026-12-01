'use client'

import { useRef, useEffect, useState, useMemo } from 'react'
import dynamic from 'next/dynamic'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Sculptural 3D Open Book using clean curved page contours (no triangulated plane clutter)
function OpenBook3D() {
  const groupRef = useRef<THREE.Group>(null)
  const viewportWidth = useThree((s) => s.viewport.width)
  const bookScale = Math.min(1.08, Math.max(0.55, viewportWidth / 3.95))

  const { pageGeo, accentGeo } = useMemo(() => {
    const pts: number[] = []
    const accentPts: number[] = []

    const pushSeg = (arr: number[], x1: number, y1: number, z1: number, x2: number, y2: number, z2: number) => {
      arr.push(x1, y1, z1, x2, y2, z2)
    }

    // Book dimensions
    const W = 1.65 // half-width (one page)
    const H = 2.05 // page height
    const segs = 14

    // Curved page height profile: rises smoothly from spine (x=0) and settles at outer edge
    const pageZ = (u: number, lift: number) =>
      Math.sin(u * Math.PI) * (0.28 + lift * 0.24) + u * 0.06

    // 1. Hardcover base boards (left & right, slightly larger than pages)
    const cw = W + 0.1
    const ch = H * 0.5 + 0.08
    // Left cover outline
    pushSeg(accentPts, 0, -ch, -0.05, -cw, -ch, 0.04)
    pushSeg(accentPts, -cw, -ch, 0.04, -cw, ch, 0.04)
    pushSeg(accentPts, -cw, ch, 0.04, 0, ch, -0.05)
    // Right cover outline
    pushSeg(accentPts, 0, -ch, -0.05, cw, -ch, 0.04)
    pushSeg(accentPts, cw, -ch, 0.04, cw, ch, 0.04)
    pushSeg(accentPts, cw, ch, 0.04, 0, ch, -0.05)
    // Spine
    pushSeg(accentPts, 0, -ch, -0.06, 0, ch, -0.06)

    // 2. Stacked page layers (4 left, 4 right + 2 gently fanned mid-pages)
    const layers = [0, 0.18, 0.36, 0.62]
    layers.forEach((lift, idx) => {
      const target = idx === layers.length - 1 ? accentPts : pts
      const yTop = H * 0.5 - idx * 0.015
      const yBot = -yTop
      const xScale = 1 - idx * 0.03

      for (const dir of [-1, 1]) {
        for (let i = 0; i < segs; i++) {
          const u1 = i / segs
          const u2 = (i + 1) / segs
          const x1 = dir * u1 * W * xScale
          const x2 = dir * u2 * W * xScale
          const z1 = pageZ(u1, lift)
          const z2 = pageZ(u2, lift)

          // Top & bottom curved page edges
          pushSeg(target, x1, yTop, z1, x2, yTop, z2)
          pushSeg(target, x1, yBot, z1, x2, yBot, z2)
        }
        // Outer vertical page edge
        const outerX = dir * W * xScale
        const outerZ = pageZ(1, lift)
        pushSeg(target, outerX, yBot, outerZ, outerX, yTop, outerZ)
      }
    })

    // 3. Subtle horizontal "text lines" on the top open spread
    const topLift = layers[layers.length - 1]
    for (const dir of [-1, 1]) {
      for (let row = -3; row <= 3; row++) {
        const y = row * 0.22
        const uStart = 0.18
        const uEnd = row === 3 ? 0.62 : 0.82
        for (let i = 0; i < 6; i++) {
          const u1 = uStart + (uEnd - uStart) * (i / 6)
          const u2 = uStart + (uEnd - uStart) * ((i + 1) / 6)
          pushSeg(
            pts,
            dir * u1 * W * 0.91,
            y,
            pageZ(u1, topLift) + 0.01,
            dir * u2 * W * 0.91,
            y,
            pageZ(u2, topLift) + 0.01
          )
        }
      }
    }

    const g1 = new THREE.BufferGeometry()
    g1.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))

    const g2 = new THREE.BufferGeometry()
    g2.setAttribute('position', new THREE.Float32BufferAttribute(accentPts, 3))

    return { pageGeo: g1, accentGeo: g2 }
  }, [])

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.elapsedTime
    groupRef.current.rotation.y = Math.sin(t * 0.4) * 0.35
    groupRef.current.rotation.x = -0.32 + Math.cos(t * 0.3) * 0.06
    groupRef.current.position.y = Math.sin(t * 0.8) * 0.06
  })

  return (
    <group ref={groupRef} scale={bookScale}>
      <lineSegments geometry={pageGeo}>
        <lineBasicMaterial color="#C8963E" transparent opacity={0.35} />
      </lineSegments>
      <lineSegments geometry={accentGeo}>
        <lineBasicMaterial color="#E8B86D" transparent opacity={0.62} />
      </lineSegments>
    </group>
  )
}

function DealRoom3D() {
  return (
    <Canvas camera={{ position: [0, 0, 4.8], fov: 46 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
      <OpenBook3D />
    </Canvas>
  )
}

const DealRoom3DClient = dynamic(() => Promise.resolve(DealRoom3D), { ssr: false })

const PILLARS = [
  { num: '01', word: 'Plan',     desc: 'Business model & strategy' },
  { num: '02', word: 'Price',    desc: 'Financials & valuation' },
  { num: '03', word: 'Present',  desc: 'Pitch to a live panel' },
  { num: '04', word: 'Persuade', desc: 'Win investor support' },
]

export default function DealRoomSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [show3D, setShow3D] = useState(false)

  useEffect(() => {
    // Only mount 3D Open Book on desktop where it has open stage space; keeps mobile instant
    if (window.innerWidth <= 768) return
    const el = sectionRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow3D(true)
          io.disconnect()
        }
      },
      { rootMargin: '600px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.dealroom__pillar',
        { x: -30, opacity: 0 },
        {
          x: 0, opacity: 1,
          duration: 0.6, ease: 'power3.out', stagger: 0.1,
          scrollTrigger: { trigger: '.dealroom__pillars', start: 'top 80%' },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="dealroom">
      <div className="dealroom__canvas-bg">
        {show3D ? <DealRoom3DClient /> : null}
      </div>

      <div className="dealroom__content">
        <div>
          <span className="dealroom__label">06 · Commerce · Signature Event</span>
          <h2 className="dealroom__title">
            The <em>Deal Room</em>
          </h2>
          <p className="dealroom__desc">
            Step into the room where ideas meet investors. Pitch your business idea to a panel,
            defend your numbers and win their support. The skills every successful business leader needs.
          </p>

          <div className="dealroom__pillars">
            {PILLARS.map((p) => (
              <div key={p.num} className="dealroom__pillar">
                <span className="dealroom__pillar__num">{p.num}</span>
                <span className="dealroom__pillar__word">{p.word}</span>
                <span className="dealroom__pillar__desc">{p.desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right side: quote floating over the 3D canvas */}
        <div className="dealroom__quote-wrap">
          <p className="dealroom__quote">
            &ldquo;Future Business Leaders<br />Need Personal Attention.&rdquo;
          </p>
        </div>
      </div>
    </section>
  )
}
