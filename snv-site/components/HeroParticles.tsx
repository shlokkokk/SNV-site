'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

// ─── 3D Official Heritage Plaque of Shree Narayan Vidhyalay ─────────────────
// An elite architectural 3D glass & heritage gold installation featuring
// the 100% exact official school logo with full typography and curves.
function OfficialSNVEmblem() {
  const groupRef = useRef<THREE.Group>(null)
  const { size, viewport } = useThree()
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 })

  // Fluid responsive positioning for desktop and mobile:
  // Desktop: comfortably anchored in the right hemisphere with zero overlap onto text
  // Mobile: elevated in the upper portion so text remains 100% readable
  const isMobile = size.width < 768
  const responsiveScale = isMobile
    ? Math.min(viewport.width / 5.4, 0.58)
    : Math.min(viewport.width / 8.5, 0.85)

  const responsivePosX = isMobile ? 0 : Math.min(viewport.width * 0.28, 2.7)
  const responsivePosY = isMobile ? Math.min(viewport.height * 0.22, 1.4) : 0

  // Load the 1800x2340 vector SVG texture
  const logoTexture = useMemo(() => {
    if (typeof window === 'undefined') return null
    const loader = new THREE.TextureLoader()
    const tex = loader.load('/snv_logo.svg')
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 16
    tex.minFilter = THREE.LinearMipmapLinearFilter
    tex.magFilter = THREE.LinearFilter
    return tex
  }, [])

  // Proportions of 600x780 SVG -> 2.4w x 3.12h
  const plaqueWidth = 2.45
  const plaqueHeight = 3.18
  const plaqueDepth = 0.08

  useFrame((state) => {
    const t = state.clock.getElapsedTime()

    // Smooth inertia tracking
    mouse.current.x += (mouse.current.targetX - mouse.current.x) * 0.05
    mouse.current.y += (mouse.current.targetY - mouse.current.y) * 0.05

    if (groupRef.current) {
      // Gentle mouse parallax tilt with ambient float
      groupRef.current.rotation.y = mouse.current.x * 0.45 + Math.sin(t * 0.4) * 0.04
      groupRef.current.rotation.x = -mouse.current.y * 0.3 + Math.cos(t * 0.5) * 0.03
    }
  })

  return (
    <group
      ref={groupRef}
      onPointerMove={(e) => {
        mouse.current.targetX = (e.clientX / size.width) * 2 - 1
        mouse.current.targetY = -(e.clientY / size.height) * 2 + 1
      }}
      position={[responsivePosX, responsivePosY, 0]}
      scale={responsiveScale}
    >
      {/* ─── Frosted Smoked Glass Plaque Slab ─── */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[plaqueWidth, plaqueHeight, plaqueDepth]} />
        <meshPhysicalMaterial
          color="#0F0F0F"
          roughness={0.2}
          metalness={0.2}
          transmission={0.6}
          ior={1.5}
          thickness={0.5}
          reflectivity={0.8}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
          transparent
          opacity={0.92}
        />
      </mesh>

      {/* ─── Heritage Gold Border Frame ─── */}
      {/* Top Bar */}
      <mesh position={[0, plaqueHeight / 2 + 0.015, 0]}>
        <boxGeometry args={[plaqueWidth + 0.06, 0.03, plaqueDepth + 0.03]} />
        <meshStandardMaterial color="#C8963E" metalness={0.95} roughness={0.18} />
      </mesh>
      {/* Bottom Bar */}
      <mesh position={[0, -plaqueHeight / 2 - 0.015, 0]}>
        <boxGeometry args={[plaqueWidth + 0.06, 0.03, plaqueDepth + 0.03]} />
        <meshStandardMaterial color="#C8963E" metalness={0.95} roughness={0.18} />
      </mesh>
      {/* Left Bar */}
      <mesh position={[-plaqueWidth / 2 - 0.015, 0, 0]}>
        <boxGeometry args={[0.03, plaqueHeight + 0.06, plaqueDepth + 0.03]} />
        <meshStandardMaterial color="#C8963E" metalness={0.95} roughness={0.18} />
      </mesh>
      {/* Right Bar */}
      <mesh position={[plaqueWidth / 2 + 0.015, 0, 0]}>
        <boxGeometry args={[0.03, plaqueHeight + 0.06, plaqueDepth + 0.03]} />
        <meshStandardMaterial color="#C8963E" metalness={0.95} roughness={0.18} />
      </mesh>

      {/* ─── Corner Gold Rivets / Fasteners ─── */}
      {[
        [-plaqueWidth / 2 + 0.1, plaqueHeight / 2 - 0.1],
        [plaqueWidth / 2 - 0.1, plaqueHeight / 2 - 0.1],
        [-plaqueWidth / 2 + 0.1, -plaqueHeight / 2 + 0.1],
        [plaqueWidth / 2 - 0.1, -plaqueHeight / 2 + 0.1],
      ].map(([x, y], i) => (
        <mesh key={i} position={[x, y, plaqueDepth / 2 + 0.01]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.035, 0.035, 0.02, 16]} />
          <meshStandardMaterial color="#E8B86D" metalness={0.95} roughness={0.15} />
        </mesh>
      ))}

      {/* ─── The Official Vector Logo (Front Face) ─── */}
      {logoTexture && (
        <mesh position={[0, 0, plaqueDepth / 2 + 0.005]}>
          <planeGeometry args={[plaqueWidth - 0.15, plaqueHeight - 0.15]} />
          <meshStandardMaterial
            map={logoTexture}
            transparent
            roughness={0.25}
            metalness={0.1}
          />
        </mesh>
      )}

      {/* ─── Subtle Ambient Golden Thought Sparks ─── */}
      {[-1.5, 1.5, -1.8, 1.7].map((x, i) => (
        <mesh key={i} position={[x, (i % 2 === 0 ? 1.2 : -1.0), 0.2]}>
          <sphereGeometry args={[0.02, 12, 12]} />
          <meshBasicMaterial color="#C8963E" />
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
      <ambientLight intensity={1.4} />
      <directionalLight position={[6, 8, 7]} intensity={2.6} color="#FFF8E7" />
      <directionalLight position={[-6, -4, -4]} intensity={1.2} color="#C8963E" />
      <spotLight
        position={[0, 6, 5]}
        intensity={2.2}
        angle={0.6}
        penumbra={1}
        color="#FFE4B5"
      />

      <Float speed={1.5} rotationIntensity={0.08} floatIntensity={0.2}>
        <OfficialSNVEmblem />
      </Float>
    </Canvas>
  )
}
