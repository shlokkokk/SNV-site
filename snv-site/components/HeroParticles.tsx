'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

// ─── 3D Official Shree Narayan Vidhyalay Sculpted Monogram ──────────────────
// 100% Exact geometry derived from the official school SVG:
// - Exact asymmetric Red Chevron Base
// - Exact sweeping Royal Blue Flame ("S") with crisp white rim separation
// - Left & Right Red Vertical Uprights ("N")
// - Obsidian & Heritage Gold Medallion Backing
function SNV3DLogo() {
  const emblemGroup = useRef<THREE.Group>(null)
  const { size, viewport } = useThree()
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 })

  // Fluid responsive positioning for desktop and mobile
  const isMobile = size.width < 768
  const responsiveScale = isMobile
    ? Math.min(viewport.width / 5.6, 0.58)
    : Math.min(viewport.width / 7.6, 0.88)

  const responsivePosX = isMobile ? 0 : Math.min(viewport.width * 0.23, 2.3)
  const responsivePosY = isMobile ? Math.min(viewport.height * 0.2, 1.2) : 0

  // 1. Exact Chevron Base Shape (from gemini-svg.svg)
  const chevronGeometry = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(-1.757, -0.657)
    shape.lineTo(-0.257, -0.657)
    shape.lineTo(0.386, -1.371)
    shape.lineTo(1.386, -0.657)
    shape.lineTo(1.764, -0.657)
    shape.lineTo(0.243, -1.964)
    shape.lineTo(-0.379, -1.964)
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

  // 2. Exact Soaring Flame Shape (from gemini-svg.svg)
  const flameGeometry = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(-0.257, 1.964)
    shape.bezierCurveTo(-0.129, 1.107, 1.55, 0.857, 1.55, -0.071)
    shape.bezierCurveTo(1.55, -0.393, 1.407, -0.643, 1.286, -0.821)
    shape.bezierCurveTo(1.229, 0.214, -0.429, 0.357, -0.429, 1.393)
    shape.bezierCurveTo(-0.429, 1.643, -0.343, 1.821, -0.257, 1.964)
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

  // 3. Flame White Border Halo
  const flameBorderGeometry = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(-0.257, 1.964)
    shape.bezierCurveTo(-0.129, 1.107, 1.55, 0.857, 1.55, -0.071)
    shape.bezierCurveTo(1.55, -0.393, 1.407, -0.643, 1.286, -0.821)
    shape.bezierCurveTo(1.229, 0.214, -0.429, 0.357, -0.429, 1.393)
    shape.bezierCurveTo(-0.429, 1.643, -0.343, 1.821, -0.257, 1.964)
    shape.closePath()

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.24,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.055,
      bevelThickness: 0.055,
    })
  }, [])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()

    // Smooth inertia tracking
    mouse.current.x += (mouse.current.targetX - mouse.current.x) * 0.05
    mouse.current.y += (mouse.current.targetY - mouse.current.y) * 0.05

    if (emblemGroup.current) {
      // Gentle mouse parallax tilt with ambient float
      emblemGroup.current.rotation.y = mouse.current.x * 0.45 + Math.sin(t * 0.5) * 0.05
      emblemGroup.current.rotation.x = -mouse.current.y * 0.3 + Math.cos(t * 0.7) * 0.03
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
      <mesh position={[0, -0.1, -0.25]}>
        <cylinderGeometry args={[2.3, 2.35, 0.12, 64]} />
        <meshStandardMaterial
          color="#141414"
          roughness={0.3}
          metalness={0.7}
        />
      </mesh>

      {/* Outer Polished Heritage Gold Bezel Ring */}
      <mesh position={[0, -0.1, -0.18]}>
        <torusGeometry args={[2.28, 0.038, 24, 80]} />
        <meshStandardMaterial
          color="#C8963E"
          metalness={0.95}
          roughness={0.15}
        />
      </mesh>

      {/* Inner Fine Gold Hairline Ring */}
      <mesh position={[0, -0.1, -0.17]}>
        <torusGeometry args={[2.1, 0.016, 16, 80]} />
        <meshStandardMaterial
          color="#FAF6EE"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      {/* ─── Left Red Vertical Pillar of N ─── */}
      <mesh position={[-0.421, 0.589, 0]}>
        <boxGeometry args={[0.271, 2.25, 0.18]} />
        <meshPhysicalMaterial
          color="#E32219"
          roughness={0.2}
          metalness={0.65}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* ─── Right Red Vertical Pillar of N ─── */}
      <mesh position={[1.621, 0.554, 0]}>
        <boxGeometry args={[0.285, 2.25, 0.18]} />
        <meshPhysicalMaterial
          color="#E32219"
          roughness={0.2}
          metalness={0.65}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* ─── Bottom Red Chevron of V ─── */}
      <mesh geometry={chevronGeometry} position={[0, 0, -0.08]}>
        <meshPhysicalMaterial
          color="#E32219"
          roughness={0.2}
          metalness={0.65}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* ─── Soaring Royal Blue Flame of S with Crisp White Rim ─── */}
      {/* White Rim Layer */}
      <mesh geometry={flameBorderGeometry} position={[0, 0, -0.07]}>
        <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
      </mesh>
      {/* Main Royal Blue Core */}
      <mesh geometry={flameGeometry} position={[0, 0, -0.05]}>
        <meshPhysicalMaterial
          color="#002AE8"
          roughness={0.15}
          metalness={0.5}
          clearcoat={1.0}
          clearcoatRoughness={0.08}
        />
      </mesh>

      {/* ─── Vadodara Inscription Base Bar ─── */}
      <mesh position={[0, -2.15, 0]}>
        <boxGeometry args={[2.4, 0.045, 0.06]} />
        <meshStandardMaterial
          color="#C8963E"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      {/* Ambient Sparkles */}
      {[-1.4, 1.4, -1.7, 1.6].map((x, i) => (
        <mesh key={i} position={[x, (i % 2 === 0 ? 1.0 : -0.8), 0.3]}>
          <sphereGeometry args={[0.024, 12, 12]} />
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

      <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.22}>
        <SNV3DLogo />
      </Float>
    </Canvas>
  )
}
