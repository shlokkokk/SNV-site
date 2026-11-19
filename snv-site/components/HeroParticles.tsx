'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

// ─── Celestial Armillary of Vidhya (Knowledge & Heritage) ───────────────────
// A bespoke, high-precision astronomical astrolabe / armillary sphere
// representing the timeless pursuit of wisdom across Science, Commerce & Arts.
function ArmillarySphere() {
  const masterGroup = useRef<THREE.Group>(null)
  const ring1Ref = useRef<THREE.Group>(null)
  const ring2Ref = useRef<THREE.Group>(null)
  const ring3Ref = useRef<THREE.Group>(null)
  const coreRef = useRef<THREE.Mesh>(null)
  const orbit1Ref = useRef<THREE.Group>(null)
  const orbit2Ref = useRef<THREE.Group>(null)
  const orbit3Ref = useRef<THREE.Group>(null)

  const { size, viewport } = useThree()
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 })

  // Perfectly dynamic responsive sizing & positioning:
  // Desktop: comfortably anchored in the right hemisphere without edge clipping
  // Mobile: elevated in the upper third behind/above title so typography stays clean
  const isMobile = size.width < 768
  const responsiveScale = isMobile
    ? Math.min(viewport.width / 5.8, 0.68)
    : Math.min(viewport.width / 7.8, 1.05)

  const responsivePosX = isMobile ? 0 : Math.min(viewport.width * 0.22, 2.3)
  const responsivePosY = isMobile ? Math.min(viewport.height * 0.22, 1.4) : 0

  // Golden stardust coordinates
  const stardust = useMemo(() => {
    const points: [number, number, number][] = []
    for (let i = 0; i < 48; i++) {
      const u = Math.random()
      const v = Math.random()
      const theta = u * 2.0 * Math.PI
      const phi = Math.acos(2.0 * v - 1.0)
      const r = 1.3 + Math.random() * 1.5
      const sinPhi = Math.sin(phi)
      points.push([
        r * sinPhi * Math.cos(theta),
        r * sinPhi * Math.sin(theta),
        r * Math.cos(phi),
      ])
    }
    return points
  }, [])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()

    // Smooth inertia tracking
    mouse.current.x += (mouse.current.targetX - mouse.current.x) * 0.05
    mouse.current.y += (mouse.current.targetY - mouse.current.y) * 0.05

    if (masterGroup.current) {
      masterGroup.current.rotation.y = mouse.current.x * 0.5 + Math.sin(t * 0.15) * 0.1
      masterGroup.current.rotation.x = -mouse.current.y * 0.35 + Math.cos(t * 0.2) * 0.08
    }

    // Outer Equator Ring (Slow majestic precession)
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.12
    }

    // Middle Meridian Ring (Counter-rotational gyroscopic balance)
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -t * 0.18
      ring2Ref.current.rotation.x = Math.sin(t * 0.2) * 0.2
    }

    // Inner Diagonal Ring (Quick orbital drift)
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = t * 0.22
      ring3Ref.current.rotation.z = -t * 0.15
    }

    // Faceted Crystal Core Rotation
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.3
      coreRef.current.rotation.x = Math.sin(t * 0.4) * 0.2
    }

    // Academic Satellites (Science, Commerce, Arts)
    if (orbit1Ref.current) orbit1Ref.current.rotation.y = t * 0.45
    if (orbit2Ref.current) orbit2Ref.current.rotation.x = t * 0.35
    if (orbit3Ref.current) orbit3Ref.current.rotation.z = t * 0.4
  })

  return (
    <group
      ref={masterGroup}
      onPointerMove={(e) => {
        mouse.current.targetX = (e.clientX / size.width) * 2 - 1
        mouse.current.targetY = -(e.clientY / size.height) * 2 + 1
      }}
      position={[responsivePosX, responsivePosY, 0]}
      scale={responsiveScale}
    >
      {/* ─── Center Luminous Light of Vidhya (Knowledge) ─── */}
      <pointLight color="#FFE898" intensity={4} distance={4} />

      {/* Radiant Faceted Icosahedron Gem (The Heart of Wisdom) */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.55, 0]} />
        <meshPhysicalMaterial
          color="#FFF2CE"
          roughness={0.1}
          metalness={0.15}
          transmission={0.8}
          ior={1.6}
          thickness={1.2}
          reflectivity={0.9}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Internal Golden Emitting Core */}
      <mesh>
        <sphereGeometry args={[0.22, 24, 24]} />
        <meshBasicMaterial color="#FFCF55" />
      </mesh>

      {/* ─── Ring 1: Primary Heritage Gold Equator Ring ─── */}
      <group ref={ring1Ref}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.9, 0.032, 24, 80]} />
          <meshStandardMaterial
            color="#C8963E"
            metalness={0.92}
            roughness={0.18}
          />
        </mesh>
        {/* Cardinal Meridian Marker Nodes on Equator */}
        {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, i) => (
          <mesh
            key={i}
            position={[Math.cos(angle) * 1.9, 0, Math.sin(angle) * 1.9]}
          >
            <sphereGeometry args={[0.065, 16, 16]} />
            <meshStandardMaterial color="#FAF6EE" metalness={0.95} roughness={0.1} />
          </mesh>
        ))}
      </group>

      {/* ─── Ring 2: Antique Bronze Polar Meridian Ring ─── */}
      <group ref={ring2Ref} rotation={[0.4, 0.6, 0]}>
        <mesh>
          <torusGeometry args={[1.58, 0.026, 24, 72]} />
          <meshStandardMaterial
            color="#8B3A2A"
            metalness={0.85}
            roughness={0.25}
          />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 4]}>
          <torusGeometry args={[1.56, 0.012, 16, 64]} />
          <meshStandardMaterial
            color="#C8963E"
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
      </group>

      {/* ─── Ring 3: Fine Ecliptic Gold Ring with Degree Ticks ─── */}
      <group ref={ring3Ref} rotation={[-0.5, 0.3, 0.4]}>
        <mesh>
          <torusGeometry args={[1.25, 0.022, 24, 64]} />
          <meshStandardMaterial
            color="#F4EDE1"
            metalness={0.88}
            roughness={0.15}
          />
        </mesh>
      </group>

      {/* ─── Academic Pillar Satellites ─── */}
      {/* 1. Science Stream: Electron/Orbital Sphere */}
      <group ref={orbit1Ref}>
        <mesh position={[1.4, 0.2, 0]}>
          <sphereGeometry args={[0.09, 20, 20]} />
          <meshStandardMaterial color="#4AE3B5" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[1.4, 0.2, 0]} rotation={[0.8, 0.4, 0]}>
          <torusGeometry args={[0.16, 0.008, 12, 32]} />
          <meshBasicMaterial color="#4AE3B5" />
        </mesh>
      </group>

      {/* 2. Commerce Stream: Precision Golden Octahedron */}
      <group ref={orbit2Ref}>
        <mesh position={[0, 1.35, 0.3]} rotation={[0.5, 0.5, 0]}>
          <octahedronGeometry args={[0.11]} />
          <meshStandardMaterial color="#E8B86D" metalness={0.95} roughness={0.15} />
        </mesh>
      </group>

      {/* 3. Arts & Humanities: Luminous Alabaster Pearl */}
      <group ref={orbit3Ref}>
        <mesh position={[-0.9, -0.9, 0.6]}>
          <sphereGeometry args={[0.08, 18, 18]} />
          <meshStandardMaterial color="#F4EDE1" metalness={0.4} roughness={0.2} />
        </mesh>
      </group>

      {/* ─── Subtle Constellation Points of Thought ─── */}
      {stardust.map((pt, i) => (
        <mesh key={i} position={pt}>
          <sphereGeometry args={[0.018, 8, 8]} />
          <meshBasicMaterial color="#C8963E" transparent opacity={0.65} />
        </mesh>
      ))}
    </group>
  )
}

// ─── Main Canvas ────────────────────────────────────────────────────────────
export default function HeroParticles() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6.2], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[6, 8, 6]} intensity={2.2} color="#FFF8E7" />
      <directionalLight position={[-6, -4, -4]} intensity={1.2} color="#C8963E" />
      <spotLight
        position={[0, 6, 4]}
        intensity={2.0}
        angle={0.6}
        penumbra={1}
        color="#FFE4B5"
      />

      <Float speed={1.5} rotationIntensity={0.15} floatIntensity={0.35}>
        <ArmillarySphere />
      </Float>
    </Canvas>
  )
}
