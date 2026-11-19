'use client'

import { useRef, useMemo, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Rotating icosahedron — commerce/business energy
function BusinessShape() {
  const meshRef = useRef<THREE.Mesh>(null)
  const matRef  = useRef<THREE.MeshStandardMaterial>(null)

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.2
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
  })

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1.8, 0]} />
      <meshStandardMaterial
        ref={matRef}
        color="#C8963E"
        wireframe
        transparent
        opacity={0.4}
      />
    </mesh>
  )
}

function DealRoom3D() {
  return (
    <Canvas camera={{ position: [0, 0, 4.5], fov: 50 }} dpr={[1, 1.5]} gl={{ antialias: false, alpha: true }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[3, 3, 3]} intensity={1.5} color="#C8963E" />
      <BusinessShape />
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
        <DealRoom3DClient />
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

        {/* Right side is just the 3D canvas behind */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.1rem, 2vw, 1.4rem)', fontWeight: 400, color: 'rgba(250,250,250,0.3)', fontStyle: 'italic', lineHeight: 1.6 }}>
            "Future Business Leaders<br />Need Personal Attention."
          </p>
        </div>
      </div>
    </section>
  )
}
