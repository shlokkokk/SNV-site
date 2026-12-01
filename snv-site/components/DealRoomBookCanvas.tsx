'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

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

export default function DealRoomBookCanvas() {
  return (
    <Canvas camera={{ position: [0, 0, 4.8], fov: 46 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
      <OpenBook3D />
    </Canvas>
  )
}
