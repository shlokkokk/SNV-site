'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

// ─── 3D Official Shree Narayan Vidhyalay Sculpted Monogram ──────────────────
// An ultra-sharp, physical 3D extrusion of the authentic SNV emblem:
// - Red Chevron Base ("V") & Upright Pillars ("N")
// - Dynamic Royal Blue Soaring Flame ("S")
// - Polished Heritage Gold Trim & Obsidian Medallion
function SNV3DLogo() {
  const emblemGroup = useRef<THREE.Group>(null)
  const { size, viewport } = useThree()
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 })

  // Fluid responsive positioning and auto-fitting for PC & mobile
  const isMobile = size.width < 768
  const responsiveScale = isMobile
    ? Math.min(viewport.width / 5.2, 0.65)
    : Math.min(viewport.width / 7.2, 0.95)

  const responsivePosX = isMobile ? 0 : Math.min(viewport.width * 0.23, 2.4)
  const responsivePosY = isMobile ? Math.min(viewport.height * 0.2, 1.2) : 0

  // 1. Construct Chevron ("V") Shape
  const chevronGeometry = useMemo(() => {
    const shape = new THREE.Shape()
    // Outer V contour
    shape.moveTo(-1.25, -0.45)
    shape.lineTo(0, -1.65)
    shape.lineTo(1.25, -0.45)
    shape.lineTo(0.85, -0.45)
    // Inner V contour
    shape.lineTo(0, -1.25)
    shape.lineTo(-0.85, -0.45)
    shape.closePath()

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.035,
      bevelThickness: 0.035,
    })
  }, [])

  // 2. Construct Soaring Flame ("S") Shape
  const flameGeometry = useMemo(() => {
    const shape = new THREE.Shape()
    // Starts at top tip
    shape.moveTo(-0.12, 1.25)
    // Outer convex curve sweeping down to right pillar
    shape.bezierCurveTo(0.08, 0.95, 0.55, 0.55, 0.72, -0.42)
    // Small bottom rounded edge
    shape.lineTo(0.55, -0.42)
    // Inner concave curve sweeping back up to the top tip
    shape.bezierCurveTo(0.35, 0.25, 0.08, 0.68, -0.12, 1.25)
    shape.closePath()

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 1,
      bevelSize: 0.03,
      bevelThickness: 0.03,
    })
  }, [])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()

    // Smooth inertia tracking
    mouse.current.x += (mouse.current.targetX - mouse.current.x) * 0.05
    mouse.current.y += (mouse.current.targetY - mouse.current.y) * 0.05

    if (emblemGroup.current) {
      // Gentle mouse parallax tilt with ambient float
      emblemGroup.current.rotation.y = mouse.current.x * 0.5 + Math.sin(t * 0.6) * 0.06
      emblemGroup.current.rotation.x = -mouse.current.y * 0.35 + Math.cos(t * 0.8) * 0.04
    }
  })

  return (
    <group
      ref={emblemGroup}
      onPointerMove={(e) => {
        mouse.current.targetX = (e.clientX / size.width) * 2 - 1
        mouse.current.targetY = -(e.clientY / size.height) * 2 + 1
      }}
      position={[responsivePosX, responsivePosY, 0]}
      scale={responsiveScale}
    >
      {/* ─── Luxury Obsidian & Heritage Gold Medallion Backing ─── */}
      <mesh position={[0, -0.1, -0.22]}>
        <cylinderGeometry args={[2.0, 2.05, 0.12, 64]} />
        <meshStandardMaterial
          color="#141414"
          roughness={0.3}
          metalness={0.7}
        />
      </mesh>

      {/* Outer Polished Heritage Gold Bezel Ring */}
      <mesh position={[0, -0.1, -0.16]}>
        <torusGeometry args={[1.98, 0.035, 24, 80]} />
        <meshStandardMaterial
          color="#C8963E"
          metalness={0.95}
          roughness={0.15}
        />
      </mesh>

      {/* Inner Fine Gold Hairline Ring */}
      <mesh position={[0, -0.1, -0.15]}>
        <torusGeometry args={[1.82, 0.015, 16, 80]} />
        <meshStandardMaterial
          color="#FAF6EE"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      {/* ─── Left Red Vertical Pillar of N ─── */}
      <mesh position={[-0.72, 0.38, 0]}>
        <boxGeometry args={[0.26, 1.85, 0.18]} />
        <meshPhysicalMaterial
          color="#E61E14"
          roughness={0.2}
          metalness={0.65}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* ─── Right Red Vertical Pillar of N ─── */}
      <mesh position={[0.72, 0.38, 0]}>
        <boxGeometry args={[0.26, 1.85, 0.18]} />
        <meshPhysicalMaterial
          color="#E61E14"
          roughness={0.2}
          metalness={0.65}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* ─── Bottom Red Chevron of V ─── */}
      <mesh geometry={chevronGeometry} position={[0, 0, -0.08]}>
        <meshPhysicalMaterial
          color="#E61E14"
          roughness={0.2}
          metalness={0.65}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* ─── Soaring Royal Blue Flame of S ─── */}
      <mesh geometry={flameGeometry} position={[0, 0, -0.05]}>
        <meshPhysicalMaterial
          color="#0052CC"
          roughness={0.15}
          metalness={0.5}
          clearcoat={1.0}
          clearcoatRoughness={0.08}
        />
      </mesh>

      {/* ─── Vadodara Inscription Base Bar ─── */}
      <mesh position={[0, -1.82, 0]}>
        <boxGeometry args={[2.1, 0.04, 0.06]} />
        <meshStandardMaterial
          color="#C8963E"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      {/* Ambient Sparkles of Excellence */}
      {[-1.2, 1.2, -1.5, 1.4].map((x, i) => (
        <mesh key={i} position={[x, (i % 2 === 0 ? 0.9 : -0.7), 0.3]}>
          <sphereGeometry args={[0.022, 12, 12]} />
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
      <ambientLight intensity={1.2} />
      <directionalLight position={[6, 8, 7]} intensity={2.6} color="#FFF8E7" />
      <directionalLight position={[-6, -4, -4]} intensity={1.2} color="#C8963E" />
      <spotLight
        position={[0, 6, 5]}
        intensity={2.4}
        angle={0.6}
        penumbra={1}
        color="#FFE4B5"
      />

      <Float speed={1.6} rotationIntensity={0.12} floatIntensity={0.25}>
        <SNV3DLogo />
      </Float>
    </Canvas>
  )
}
