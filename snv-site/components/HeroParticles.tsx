'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'

export default function HeroParticles() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // 1. Scene, Camera & Renderer Setup
    const scene = new THREE.Scene()

    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || window.innerHeight

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 2000)
    camera.position.set(0, 0, 950)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    container.appendChild(renderer.domElement)

    // 2. Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xfff8ed, 1.6)
    scene.add(ambientLight)

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4)
    keyLight.position.set(300, 400, 500)
    keyLight.castShadow = true
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight(0xc8963e, 1.4)
    rimLight.position.set(-400, -200, -300)
    scene.add(rimLight)

    const frontFill = new THREE.DirectionalLight(0xffffff, 0.8)
    frontFill.position.set(0, 0, 600)
    scene.add(frontFill)

    // 3. Parent Group for the Entire 3D Logo
    const logoGroup = new THREE.Group()
    scene.add(logoGroup)

    // Helper function to extrude vector shapes into 3D meshes
    function createExtrudedPart(svgString: string, colorHex: number, depth: number, zOffset: number, bevelSize = 2.5) {
      const loader = new SVGLoader()
      const data = loader.parse(svgString)
      const partGroup = new THREE.Group()

      const material = new THREE.MeshStandardMaterial({
        color: colorHex,
        roughness: 0.28,
        metalness: 0.18,
      })

      data.paths.forEach((path) => {
        const shapes = path.toShapes()
        shapes.forEach((shape) => {
          const geometry = new THREE.ExtrudeGeometry(shape, {
            depth: depth,
            bevelEnabled: true,
            bevelThickness: bevelSize,
            bevelSize: bevelSize,
            bevelSegments: 4,
            curveSegments: 32,
          })

          const mesh = new THREE.Mesh(geometry, material)
          mesh.castShadow = true
          mesh.receiveShadow = true
          mesh.position.z = zOffset
          partGroup.add(mesh)
        })
      })

      // Flip Y-axis because SVG coordinates go top-down while Three.js goes bottom-up
      partGroup.scale.y = -1
      partGroup.position.set(-300, 390, 0) // Center the 600x780 coordinate space at (0,0,0)
      return partGroup
    }

    // 4. Build 3D Geometric Elements

    // A. Left Vertical Red Pillar
    const leftPillarSVG = `<svg xmlns="http://www.w3.org/2000/svg"><path d="M 260 150 H 298 V 465 H 260 Z"/></svg>`
    logoGroup.add(createExtrudedPart(leftPillarSVG, 0xE32219, 22, 0))

    // B. Right Vertical Red Pillar
    const rightPillarSVG = `<svg xmlns="http://www.w3.org/2000/svg"><path d="M 545 155 H 585 V 470 H 545 Z"/></svg>`
    logoGroup.add(createExtrudedPart(rightPillarSVG, 0xE32219, 22, 0))

    // C. Bottom Red Chevron / Base
    const chevronSVG = `<svg xmlns="http://www.w3.org/2000/svg"><path d="M 92,482 L 302,482 L 392,582 L 532,482 L 585,482 L 372,665 L 285,665 Z"/></svg>`
    logoGroup.add(createExtrudedPart(chevronSVG, 0xE32219, 24, 2))

    // D. White Backing Frame for Blue S-Curve (creates crisp 3D separation)
    const whiteBackSVG = `<svg xmlns="http://www.w3.org/2000/svg">
      <path d="M 302,108 C 324,230 562,265 562,400 C 562,448 540,486 520,512 C 506,365 271,343 271,195 C 271,156 286,129 302,108 Z"/>
    </svg>`
    logoGroup.add(createExtrudedPart(whiteBackSVG, 0xFFFFFF, 26, 8, 1.5))

    // E. Central Blue Flame / S-Curve (raised slightly forward for depth)
    const blueCurveSVG = `<svg xmlns="http://www.w3.org/2000/svg">
      <path d="M 302,115 C 320,235 555,270 555,400 C 555,445 535,480 518,505 C 510,360 278,340 278,195 C 278,160 290,135 302,115 Z"/>
    </svg>`
    logoGroup.add(createExtrudedPart(blueCurveSVG, 0x002AE8, 28, 12, 2.5))

    // F. Outer Dark Navy Curved Border Line (smooth TubeGeometry)
    const arcCurve = new THREE.CurvePath<THREE.Vector3>()
    arcCurve.add(new THREE.LineCurve3(new THREE.Vector3(88, 465, 0), new THREE.Vector3(88, 245, 0)))

    // EllipseCurve for corner arc
    const cornerArc = new THREE.EllipseCurve(250, 245, 162, 162, Math.PI, Math.PI * 1.5, false)
    const arcPoints = cornerArc.getPoints(32).map((p) => new THREE.Vector3(p.x, p.y, 0))
    arcCurve.add(new THREE.CatmullRomCurve3(arcPoints))
    arcCurve.add(new THREE.LineCurve3(new THREE.Vector3(250, 83, 0), new THREE.Vector3(575, 83, 0)))

    const tubeGeo = new THREE.TubeGeometry(arcCurve, 80, 3.2, 12, false)
    const navyMat = new THREE.MeshStandardMaterial({ color: 0x1C245B, roughness: 0.3 })
    const navyBorderMesh = new THREE.Mesh(tubeGeo, navyMat)
    navyBorderMesh.scale.y = -1
    navyBorderMesh.position.set(-300, 390, 10)
    logoGroup.add(navyBorderMesh)

    // G. Horizontal Maroon/Red Divider Bar
    const dividerSVG = `<svg xmlns="http://www.w3.org/2000/svg"><path d="M 38 683 H 585 V 689 H 38 Z"/></svg>`
    logoGroup.add(createExtrudedPart(dividerSVG, 0xA82A24, 16, 4, 1))

    // 5. High-DPI Vector Typography Overlay ("SHREE NARAYAN VIDHYALAY" & "VADODARA")
    const textSVG = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 780" width="1200" height="1560">
        <defs>
          <path id="textArc" d="M 65,465 L 65,245 A 185,185 0 0 1 250,60 L 580,60" fill="none" />
        </defs>
        <text font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="47" fill="#BD201A" letter-spacing="1.8">
          <textPath href="#textArc" startOffset="0%">SHREE NARAYAN VIDHYALAY</textPath>
        </text>
        <text x="290" y="756" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="68" fill="#0A239E" letter-spacing="2">
          VADODARA
        </text>
      </svg>
    `

    const img = new Image()
    const svgBlob = new Blob([textSVG], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(svgBlob)

    img.onload = () => {
      const texture = new THREE.Texture(img)
      texture.colorSpace = THREE.SRGBColorSpace
      texture.needsUpdate = true

      const textPlaneGeo = new THREE.PlaneGeometry(600, 780)
      const textPlaneMat = new THREE.MeshStandardMaterial({
        map: texture,
        transparent: true,
        roughness: 0.35,
        depthWrite: false,
      })

      // Layer 3 subtle planes closely together for crisp 3D thickness
      for (let i = 0; i < 3; i++) {
        const textMesh = new THREE.Mesh(textPlaneGeo, textPlaneMat)
        textMesh.position.z = 10 + i * 1.5
        logoGroup.add(textMesh)
      }
      URL.revokeObjectURL(url)
    }
    img.src = url

    // 6. Dynamic Responsive Layout & Positioning
    // Compute world-space Y that maps to targetNDC in [-1,1] screen space
    // at the camera's distance. This guarantees pixel-accurate placement on
    // every device height — no magic numbers that drift on taller/shorter screens.
    const worldYFromNDC = (ndcY: number) => {
      const dist = camera.position.z  // 950
      const vFovRad = (camera.fov * Math.PI) / 180
      const halfH = Math.tan(vFovRad / 2) * dist
      return ndcY * halfH
    }

    let baseY = 0
    const updateLayout = () => {
      const w = container.clientWidth  || window.innerWidth
      const h = container.clientHeight || window.innerHeight

      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

      const isMobile = w <= 768
      if (isMobile) {
        // Scale so the logo fills ≈55 % of the viewport width regardless of screen size
        const targetLogoWidthPx = w * 0.55
        const logoWorldWidth    = 600 // native SVG width in world units at scale 1
        const scale             = targetLogoWidthPx / (logoWorldWidth * (950 / (950 + 0)))
        // Clamp so it never goes outside [0.14, 0.26]
        const clampedScale = Math.max(0.14, Math.min(scale, 0.26))
        logoGroup.scale.set(clampedScale, clampedScale, clampedScale)

        // Place vertically: centre of logo at ≈28 % from top of viewport (NDC ≈ +0.44)
        baseY = worldYFromNDC(0.28)
        logoGroup.position.set(0, baseY, 0)
      } else {
        // Desktop: scale to ≈ 42 % of viewport width, offset right
        const targetLogoWidthPx = w * 0.42
        const scale             = Math.min(targetLogoWidthPx / 600, 0.82)
        const clampedScale      = Math.max(0.42, Math.min(scale, 0.82))
        logoGroup.scale.set(clampedScale, clampedScale, clampedScale)

        const posX = w * 0.18          // 18 % right offset in screen-px → approx world
        baseY      = worldYFromNDC(0.06)
        logoGroup.position.set(posX * 0.9, baseY, 0)
      }
    }

    updateLayout()
    window.addEventListener('resize', updateLayout)

    // 7. Interactive Mouse Parallax (smooth damped tracking)
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 }

    const onMouseMove = (e: MouseEvent) => {
      mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1
      mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('mousemove', onMouseMove)

    // 8. Animation Loop
    let animId: number
    const clock = new THREE.Clock()

    const animate = () => {
      animId = requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()

      // Smooth inertia tracking
      mouse.x += (mouse.targetX - mouse.x) * 0.05
      mouse.y += (mouse.targetY - mouse.y) * 0.05

      // Natural 3D tilt tracking cursor + gentle ambient breathing float (no frame-rate drift)
      logoGroup.rotation.y = mouse.x * 0.35 + Math.sin(elapsed * 0.8) * 0.06
      logoGroup.rotation.x = -mouse.y * 0.25 + Math.cos(elapsed * 0.6) * 0.04
      logoGroup.position.y = baseY + Math.sin(elapsed * 1.2) * 6

      renderer.render(scene, camera)
    }

    animate()

    // Cleanup
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', updateLayout)
      window.removeEventListener('mousemove', onMouseMove)
      renderer.dispose()
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100%',
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
      }}
    />
  )
}
