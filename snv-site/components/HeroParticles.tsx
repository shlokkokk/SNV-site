'use client'

import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'

const VB_W = 600
const VB_H = 780

// Vector paths for the iconic Shree Narayan Vidhyalay emblem
const PILLAR_L = 'M 260 150 H 298 V 465 H 260 Z'
const PILLAR_R = 'M 545 155 H 585 V 470 H 545 Z'
const CHEVRON = 'M 92,482 L 302,482 L 392,582 L 532,482 L 585,482 L 372,665 L 285,665 Z'
const WHITE_BACK =
  'M 302,108 C 324,230 562,265 562,400 C 562,448 540,486 520,512 C 506,365 271,343 271,195 C 271,156 286,129 302,108 Z'
const BLUE_CURVE =
  'M 302,115 C 320,235 555,270 555,400 C 555,445 535,480 518,505 C 510,360 278,340 278,195 C 278,160 290,135 302,115 Z'
const NAVY_ARC = 'M 88 465 L 88 245 A 162 162 0 0 1 250 83 L 575 83'
const DIVIDER = 'M 38 683 H 585 V 689 H 38 Z'

type Layer = {
  kind: 'fill' | 'stroke'
  color: string
  paths: string[]
  width?: number
}

// Clean emblem layers without blurry micro-text
const LAYERS: Layer[] = [
  { kind: 'fill', color: '#E32219', paths: [PILLAR_L, PILLAR_R] },
  { kind: 'fill', color: '#E32219', paths: [CHEVRON] },
  { kind: 'fill', color: '#FFFFFF', paths: [WHITE_BACK] },
  { kind: 'fill', color: '#1B47F2', paths: [BLUE_CURVE] },
  { kind: 'stroke', color: '#1E2B6D', paths: [NAVY_ARC], width: 7 },
  { kind: 'fill', color: '#C82923', paths: [DIVIDER] },
]

export default function HeroParticles({ fitRef }: { fitRef?: RefObject<HTMLElement | null> } = {}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    let W = 0
    let H = 0
    let DPR = 1
    let N = 0
    let baseDotSize = 2.4

    // Typed particle coordinate arrays (matching Particle Logo architecture)
    let hx: Float32Array
    let hy: Float32Array
    let x: Float32Array
    let y: Float32Array
    let vx: Float32Array
    let vy: Float32Array
    let zz: Float32Array
    let ph: Float32Array
    let calm: Float32Array
    let state: Uint8Array
    let tt: Float32Array
    let freeT: Float32Array
    let baseHex: string[]

    const ptr = {
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      active: false,
      burst: 0,
      touch: false,
    }

    const par = { x: 0, y: 0 }
    let scrollRatio = 0

    // Sample high-density particle field
    const sampleLogo = (wTarget: number, hTarget: number, offX: number, offY: number) => {
      const off = document.createElement('canvas')
      const ow = Math.max(100, Math.round(wTarget))
      const oh = Math.max(100, Math.round(hTarget))
      off.width = ow
      off.height = oh
      const o = off.getContext('2d', { willReadFrequently: true })
      if (!o) return

      const s = ow / VB_W
      o.setTransform(s, 0, 0, s, 0, 0)

      LAYERS.forEach((L) => {
        o.fillStyle = L.color
        o.strokeStyle = L.color
        o.lineWidth = L.width ?? 6
        o.lineCap = 'round'
        o.lineJoin = 'round'
        L.paths.forEach((p) => {
          const path = new Path2D(p)
          if (L.kind === 'fill') o.fill(path)
          else o.stroke(path)
        })
      })

      const imgData = o.getImageData(0, 0, ow, oh)
      const data = imgData.data

      let activePixels = 0
      for (let i = 3; i < data.length; i += 4) {
        if (data[i] > 60) activePixels++
      }

      const isMobile = window.innerWidth <= 768
      const targetCount = isMobile ? 6500 : 12000
      const step = Math.max(1.7, Math.sqrt(activePixels / targetCount))
      baseDotSize = isMobile ? 2.2 : 2.5

      const pxList: number[] = []
      const pyList: number[] = []
      const colList: string[] = []
      const ttList: number[] = []
      const zzList: number[] = []
      const phList: number[] = []

      for (let gy = 0; gy < oh; gy += step) {
        for (let gx = 0; gx < ow; gx += step) {
          const sx = Math.min(ow - 1, Math.floor(gx + (Math.random() - 0.5) * step * 0.6))
          const sy = Math.min(oh - 1, Math.floor(gy + (Math.random() - 0.5) * step * 0.6))
          const idx = (sy * ow + sx) * 4
          const a = data[idx + 3]
          if (a > 60) {
            const r = data[idx]
            const g = data[idx + 1]
            const b = data[idx + 2]
            const hex = `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`

            const worldX = offX + sx
            const worldY = offY + sy
            pxList.push(worldX)
            pyList.push(worldY)
            colList.push(hex)
            ttList.push((sx / ow) * 0.65 + (sy / oh) * 0.35 + (Math.random() - 0.5) * 0.1)
            zzList.push(Math.random())
            phList.push(Math.random() * Math.PI * 2)
          }
        }
      }

      N = pxList.length
      if (N === 0) return

      hx = Float32Array.from(pxList)
      hy = Float32Array.from(pyList)
      x = new Float32Array(N)
      y = new Float32Array(N)
      vx = new Float32Array(N)
      vy = new Float32Array(N)
      zz = Float32Array.from(zzList)
      ph = Float32Array.from(phList)
      calm = new Float32Array(N).fill(1)
      state = new Uint8Array(N)
      tt = Float32Array.from(ttList)
      freeT = new Float32Array(N)
      baseHex = colList

      // Swirling initial entrance
      for (let i = 0; i < N; i++) {
        const ang = Math.random() * Math.PI * 2
        const rad = 40 + Math.random() * 260
        x[i] = hx[i] + Math.cos(ang) * rad
        y[i] = hy[i] + Math.sin(ang) * rad
        vx[i] = (Math.random() - 0.5) * 4
        vy[i] = (Math.random() - 0.5) * 4
      }
    }

    const computeLayout = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      W = Math.max(1, Math.floor(rect.width))
      H = Math.max(1, Math.floor(rect.height))
      DPR = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(W * DPR)
      canvas.height = Math.round(H * DPR)
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0)

      const fit = fitRef?.current
      let logoW = 0
      let logoH = 0
      let offX = 0
      let offY = 0

      if (fit && fit.getBoundingClientRect().width > 10) {
        const fr = fit.getBoundingClientRect()
        logoW = Math.min(fr.width, (fr.height * VB_W) / VB_H)
        logoH = (logoW * VB_H) / VB_W
        offX = fr.left - rect.left + (fr.width - logoW) / 2
        offY = fr.top - rect.top + (fr.height - logoH) / 2
      } else {
        const isMobile = W <= 768
        if (isMobile) {
          logoW = Math.min(W * 0.55, H * 0.28, 220)
          logoH = (logoW * VB_H) / VB_W
          offX = (W - logoW) / 2
          offY = Math.max(55, Math.min(85, H * 0.1))
        } else {
          logoW = Math.min(W * 0.38, H * 0.70, 520)
          logoH = (logoW * VB_H) / VB_W
          offX = W * 0.68 - logoW / 2
          offY = (H - logoH) / 2
        }
      }

      sampleLogo(logoW, logoH, offX, offY)
    }

    computeLayout()

    const onResize = () => {
      computeLayout()
    }
    window.addEventListener('resize', onResize)

    // Interactive pointer handling with spring physics
    const setPtr = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      const nx = e.clientX - r.left
      const ny = e.clientY - r.top
      if (ptr.active) {
        ptr.vx = ptr.vx * 0.55 + (nx - ptr.x) * 0.45
        ptr.vy = ptr.vy * 0.55 + (ny - ptr.y) * 0.45
      }
      ptr.x = nx
      ptr.y = ny
      ptr.active = true
      ptr.touch = e.pointerType === 'touch' || e.pointerType === 'pen'
    }

    const onPointerDown = (e: PointerEvent) => {
      setPtr(e)
      ptr.burst = 1.6 // Shockwave burst on tap/click!
    }

    const onPointerLeave = () => {
      ptr.active = false
    }

    window.addEventListener('pointermove', setPtr, { passive: true })
    canvas.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointerup', onPointerLeave)

    // Scroll integration for disintegration
    const onScroll = () => {
      scrollRatio = Math.max(0, Math.min(1.2, window.scrollY / (window.innerHeight * 0.8)))
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    // Physics Loop
    let last = performance.now()
    const frame = (now: number) => {
      animId = requestAnimationFrame(frame)
      const dt = Math.min(64, now - last)
      last = now
      const k = Math.min(dt / 16.667, 2.5)

      ctx.clearRect(0, 0, W, H)
      if (N === 0) return

      // Dampen pointer impulse
      ptr.burst *= Math.pow(0.88, k)
      ptr.vx *= Math.pow(0.88, k)
      ptr.vy *= Math.pow(0.88, k)

      const base = Math.min(W, H)
      const R = (ptr.touch ? 0.20 : 0.15) * base * (1 + ptr.burst * 1.1)
      const R2 = R * R
      const str = 1.8 + ptr.burst * 4.2

      // Rubber-band elastic spring damping
      const damp = Math.pow(0.83, k)
      const dampF = Math.pow(0.95, k)
      const tm1 = now * 0.00065
      const tm2 = now * 0.00055

      const dissolveFront = scrollRatio * 1.25

      // Parallax 3D tilt tracking
      let tx = 0
      let ty = 0
      if (ptr.active) {
        tx = ((ptr.x - W / 2) / W) * 20
        ty = ((ptr.y - H / 2) / H) * 12
      } else {
        tx = Math.sin(now * 0.0004) * 7
        ty = Math.cos(now * 0.0003) * 4
      }
      par.x += (tx - par.x) * 0.05 * k
      par.y += (ty - par.y) * 0.05 * k

      // Pre-sort draw buckets by color to minimize fillStyle switches
      const buckets = new Map<string, number[]>()

      for (let i = 0; i < N; i++) {
        const px = x[i]
        const py = y[i]
        let ax = 0
        let ay = 0
        let st = state[i]

        // Scroll disintegration trigger
        if (scrollRatio > 0.04 && tt[i] <= dissolveFront) {
          if (st === 0) {
            st = 1
            state[i] = 1
            freeT[i] = now
            vx[i] += (Math.random() - 0.5) * 5
            vy[i] -= 2 + Math.random() * 3.5
          }
        } else if (scrollRatio <= 0.04 && st === 1) {
          st = 0
          state[i] = 0
          calm[i] = 0
          freeT[i] = now
        }

        if (st === 0) {
          // Bound Spring Dynamics: calm recovers from 0 to 1
          let c = calm[i]
          if (c < 1) {
            c += 0.022 * k
            if (c > 1) c = 1
            calm[i] = c
          }
          const K = 0.012 + 0.075 * c * c
          ax = (hx[i] - px) * K
          ay = (hy[i] - py) * K

          // Multi-frequency organic turbulence scribble (living vibration)
          ax += Math.sin(py * 0.018 + tm1 + ph[i]) * 0.12 + Math.sin(px * 0.038 + tm2 * 1.6) * 0.05
          ay += Math.cos(px * 0.018 + tm2 + ph[i] * 1.3) * 0.12 + Math.cos(py * 0.038 + tm1 * 1.6) * 0.05
        } else {
          // Disintegrated dust drift
          ax = Math.sin(py * 0.011 + tm1 + ph[i]) * 0.06 + (hx[i] - px) * 0.0006
          ay = Math.cos(px * 0.011 + tm2 + ph[i] * 1.3) * 0.06 - 0.12 * scrollRatio
        }

        // Pointer Repulsion & Kinetic Fling
        if (ptr.active) {
          const dx = px - ptr.x
          const dy = py - ptr.y
          const d2 = dx * dx + dy * dy
          if (d2 < R2) {
            const d = Math.sqrt(d2) + 0.001
            let f = 1 - d / R
            f = f * f * str
            ax += (dx / d) * f * 2.8 + ptr.vx * f * 0.16
            ay += (dy / d) * f * 2.8 + ptr.vy * f * 0.16
            calm[i] = 0 // Disturbs spring to induce bouncy recoil
          }
        }

        const curDamp = st === 0 ? damp : dampF
        const nvx = (vx[i] + ax * k) * curDamp
        const nvy = (vy[i] + ay * k) * curDamp
        vx[i] = nvx
        vy[i] = nvy
        x[i] = px + nvx * k
        y[i] = py + nvy * k

        // Keep authentic vector brand colors with zero ugly blotches
        const drawColor = baseHex[i]

        let list = buckets.get(drawColor)
        if (!list) {
          list = []
          buckets.set(drawColor, list)
        }
        list.push(i)
      }

      // Render grouped buckets
      buckets.forEach((indices, col) => {
        ctx.fillStyle = col
        const len = indices.length
        for (let j = 0; j < len; j++) {
          const idx = indices[j]
          const z = zz[idx]
          const s = baseDotSize * (0.75 + z * 0.5)
          const px = x[idx] + par.x * (z - 0.5)
          const py = y[idx] + par.y * (z - 0.5)
          ctx.fillRect(px - s / 2, py - s / 2, s, s)
        }
      })
    }

    animId = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', setPtr)
      canvas.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointerup', onPointerLeave)
      window.removeEventListener('scroll', onScroll)
    }
  }, [fitRef])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        display: 'block',
        pointerEvents: 'auto',
        touchAction: 'pan-y',
      }}
      aria-label="Shree Narayan Vidhyalay interactive living particle logo"
    />
  )
}
