'use client'

import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'
import * as THREE from 'three'

/**
 * HeroParticles
 * ------------------------------------------------------------------
 * The school logo, rebuilt as a GPU particle sculpture.
 *
 *  - The logo is rasterised from its original vector layers (same 600 x 780
 *    coordinate space as the old 3D build) and sampled into tens of thousands
 *    of beads that keep the real brand colours and a little real depth.
 *  - It assembles out of a vortex on load, glints with a slow warm sweep,
 *    parts around your cursor / finger, shatters outward on tap or click, and
 *    disintegrates into drifting dust as the hero scrolls away.
 *  - Nothing is hard-coded to a screen size. The logo is fitted inside the
 *    element you pass as `fitRef`, so CSS alone decides where it lives.
 */

const VB_W = 600
const VB_H = 780
const RS = 2 // raster scale used when sampling the vector layers
const Z_MID = 18 // recentres the logo's depth around z = 0
const FOV = 30
const TRAIL = 10
const MAX_PARTICLES = 90000
const INTRO_MS = 3000

/* ---------- logo vector data (identical to the original build) ---------- */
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
  id: number
  kind: 'fill' | 'stroke' | 'text'
  color: string
  paths: string[]
  width?: number
  z0: number
  z1: number
}

const LAYERS: Layer[] = [
  { id: 1, kind: 'fill', color: '#E32219', paths: [PILLAR_L, PILLAR_R], z0: 0, z1: 22 },
  { id: 2, kind: 'fill', color: '#E32219', paths: [CHEVRON], z0: 2, z1: 26 },
  { id: 3, kind: 'fill', color: '#FFFFFF', paths: [WHITE_BACK], z0: 8, z1: 34 },
  { id: 4, kind: 'fill', color: '#002AE8', paths: [BLUE_CURVE], z0: 12, z1: 40 },
  { id: 5, kind: 'stroke', color: '#1C245B', paths: [NAVY_ARC], width: 7, z0: 7, z1: 13 },
  { id: 6, kind: 'fill', color: '#A82A24', paths: [DIVIDER], z0: 4, z1: 20 },
  { id: 7, kind: 'text', color: '#FFFFFF', paths: [], z0: 10, z1: 15 },
]

const textSvg = (w: number, h: number) => `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${VB_W} ${VB_H}" width="${w}" height="${h}">
  <defs><path id="arc" d="M 65,465 L 65,245 A 185,185 0 0 1 250,60 L 580,60" fill="none"/></defs>
  <text font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="47" fill="#BD201A" letter-spacing="1.8"><textPath href="#arc" xlink:href="#arc" startOffset="0%">SHREE NARAYAN VIDHYALAY</textPath></text>
  <text x="290" y="756" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="68" fill="#0A239E" letter-spacing="2">VADODARA</text>
</svg>`

function loadTextImage(): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const blob = new Blob([textSvg(VB_W * RS, VB_H * RS)], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const img = new Image()
    img.onload = () => {
      URL.revokeObjectURL(url)
      resolve(img)
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      resolve(null)
    }
    img.src = url
  })
}

function paintLayer(
  ctx: CanvasRenderingContext2D,
  layer: Layer,
  flat: string | null,
  textImg: HTMLImageElement | null
) {
  const cw = VB_W * RS
  const ch = VB_H * RS
  if (layer.kind === 'text') {
    if (!textImg) return
    if (!flat) {
      ctx.drawImage(textImg, 0, 0, cw, ch)
      return
    }
    const tmp = document.createElement('canvas')
    tmp.width = cw
    tmp.height = ch
    const tc = tmp.getContext('2d')
    if (!tc) return
    tc.drawImage(textImg, 0, 0, cw, ch)
    tc.globalCompositeOperation = 'source-in'
    tc.fillStyle = flat
    tc.fillRect(0, 0, cw, ch)
    ctx.drawImage(tmp, 0, 0)
    return
  }
  ctx.save()
  ctx.scale(RS, RS)
  if (layer.kind === 'fill') {
    ctx.fillStyle = flat ?? layer.color
    layer.paths.forEach((d) => ctx.fill(new Path2D(d)))
  } else {
    ctx.strokeStyle = flat ?? layer.color
    ctx.lineWidth = layer.width ?? 6
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    layer.paths.forEach((d) => ctx.stroke(new Path2D(d)))
  }
  ctx.restore()
}

/* Dark brand colours (navy, deep blue) would vanish on a near-black page. */
function lift(r: number, g: number, b: number): [number, number, number] {
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
  if (lum >= 0.25) return [r, g, b]
  const k = Math.min(0.5, (0.25 - lum) * 1.9)
  return [r + (1 - r) * k, g + (1 - g) * k, b + (1 - b) * k]
}

type Samples = {
  count: number
  pos: Float32Array
  col: Float32Array
  rnd: Float32Array
  t: Float32Array
}

/**
 * Samples the logo on a jittered grid. Layers are composited back-to-front so
 * only the visible surface produces particles, and an id-map tells each
 * particle which layer (and therefore which depth slab) it belongs to.
 */
function sampleLogo(spacingUnits: number, textImg: HTMLImageElement | null): Samples {
  const cw = VB_W * RS
  const ch = VB_H * RS
  const mk = () => {
    const c = document.createElement('canvas')
    c.width = cw
    c.height = ch
    return c
  }
  const cCanvas = mk()
  const iCanvas = mk()
  const cc = cCanvas.getContext('2d', { willReadFrequently: true })
  const ic = iCanvas.getContext('2d', { willReadFrequently: true })
  if (!cc || !ic) throw new Error('2d context unavailable')

  const order = [...LAYERS].sort((a, b) => a.z1 - b.z1)
  for (const L of order) {
    paintLayer(cc, L, null, textImg)
    paintLayer(ic, L, `rgb(${L.id * 32},0,0)`, textImg)
  }
  const cd = cc.getImageData(0, 0, cw, ch).data
  const idd = ic.getImageData(0, 0, cw, ch).data
  const byId: Record<number, Layer> = {}
  LAYERS.forEach((L) => (byId[L.id] = L))

  const g = Math.max(1.5, spacingUnits * RS)
  const px: number[] = []
  const py: number[] = []
  const pz: number[] = []
  const cr: number[] = []
  const cg: number[] = []
  const cb: number[] = []

  outer: for (let gy = 0; gy < ch; gy += g) {
    for (let gx = 0; gx < cw; gx += g) {
      const sx = Math.min(cw - 1, Math.floor(gx + Math.random() * g))
      const sy = Math.min(ch - 1, Math.floor(gy + Math.random() * g))
      const i = (sy * cw + sx) * 4
      if (cd[i + 3] < 140) continue
      const id = Math.max(1, Math.min(7, Math.round(idd[i] / 32)))
      const L = byId[id]
      const ux = (sx + Math.random()) / RS
      const uy = (sy + Math.random()) / RS
      px.push(ux - VB_W / 2)
      py.push(VB_H / 2 - uy)
      pz.push(L.z0 + (L.z1 - L.z0) * Math.random() - Z_MID)
      const [r, gg, b] = lift(cd[i] / 255, cd[i + 1] / 255, cd[i + 2] / 255)
      const v = 0.9 + Math.random() * 0.2
      cr.push(Math.min(1, r * v))
      cg.push(Math.min(1, gg * v))
      cb.push(Math.min(1, b * v))
      if (px.length >= MAX_PARTICLES) break outer
    }
  }

  const n = px.length
  const pos = new Float32Array(n * 3)
  const col = new Float32Array(n * 3)
  const rnd = new Float32Array(n * 4)
  const t = new Float32Array(n)

  // Dissolve / sweep coordinate: distance along the wind direction, with a ragged front.
  let min = Infinity
  let max = -Infinity
  const proj = new Float32Array(n)
  for (let i = 0; i < n; i++) {
    const p = px[i] * 0.86 + py[i] * 0.5
    proj[i] = p
    if (p < min) min = p
    if (p > max) max = p
  }
  const span = Math.max(1, max - min)
  for (let i = 0; i < n; i++) {
    pos[i * 3] = px[i]
    pos[i * 3 + 1] = py[i]
    pos[i * 3 + 2] = pz[i]
    col[i * 3] = cr[i]
    col[i * 3 + 1] = cg[i]
    col[i * 3 + 2] = cb[i]
    rnd[i * 4] = Math.random()
    rnd[i * 4 + 1] = Math.random()
    rnd[i * 4 + 2] = Math.random()
    rnd[i * 4 + 3] = Math.random()
    const base = (proj[i] - min) / span
    const ragged = 0.05 * Math.sin(px[i] * 0.045 + py[i] * 0.03) + (Math.random() - 0.5) * 0.1
    t[i] = Math.max(0, Math.min(1.08, base * 0.92 + 0.04 + ragged))
  }
  return { count: n, pos, col, rnd, t }
}

/* ------------------------------ shaders ------------------------------ */

const VERT = /* glsl */ `
uniform float uTime;
uniform float uAssemble;
uniform float uDissolve;
uniform float uSweep;
uniform float uDotPx;
uniform float uDPR;
uniform float uCamZ;
uniform float uRadius;
uniform vec3 uTrail[${TRAIL}];
uniform vec3 uBurst;

attribute vec3 aColor;
attribute vec4 aRand;
attribute float aT;

varying vec3 vColor;
varying float vAlpha;
varying float vGlow;

void main() {
  vec3 home = position;
  float t = uTime;

  // ---- intro: particles spiral in from a wide vortex
  float ap = clamp(uAssemble * 1.55 - aRand.x * 0.55, 0.0, 1.0);
  float inv = 1.0 - ap;
  float e = 1.0 - inv * inv * inv;
  float ang = aRand.w * 6.2831853;
  vec3 start = vec3(cos(ang), sin(ang), 0.0) * (420.0 + 780.0 * aRand.y);
  start.z = (aRand.z - 0.35) * 1500.0;
  float rot = inv * inv * (2.2 + aRand.y * 2.2);
  float cs = cos(rot);
  float sn = sin(rot);
  start.xy = vec2(start.x * cs - start.y * sn, start.x * sn + start.y * cs);
  vec3 p = mix(start, home, e);
  float travel = sin(e * 3.14159265);

  // ---- idle shimmer
  float k = t * 0.8;
  p.x += sin(k + aRand.x * 6.2831853) * 0.5;
  p.y += cos(k * 1.13 + aRand.y * 6.2831853) * 0.5;
  p.z += sin(k * 0.7 + aRand.z * 6.2831853) * 1.4;

  // ---- warm sweep: a band of dust lifts and glints as it passes
  vec2 wind = normalize(vec2(0.86, 0.5));
  float bd = (aT - uSweep) / 0.045;
  float band = exp(-bd * bd);
  p.xy += wind * band * (6.0 + aRand.y * 22.0);
  p.xy += vec2(-wind.y, wind.x) * band * (aRand.w - 0.5) * 18.0;
  p.z += band * (aRand.z - 0.2) * 26.0;

  // ---- scroll disintegration
  float lc = clamp((uDissolve * 1.6 - aT) / 0.5, 0.0, 1.0);
  float sa = aRand.w * 6.2831853 + t * 0.5 + lc * 3.0;
  vec3 drift = vec3(wind * (240.0 + aRand.y * 760.0), (aRand.z - 0.3) * 560.0);
  drift.xy += vec2(cos(sa), sin(sa)) * (50.0 + aRand.x * 240.0) * lc;
  p += drift * pow(lc, 1.5);

  // ---- cursor / touch wake
  vec2 push = vec2(0.0);
  float lift = 0.0;
  float prox = 0.0;
  for (int i = 0; i < ${TRAIL}; i++) {
    vec3 tr = uTrail[i];
    vec2 d = home.xy - tr.xy;
    float dist = length(d);
    float f = 1.0 - smoothstep(0.0, uRadius, dist);
    f = f * f * tr.z;
    vec2 dir = d / (dist + 0.001);
    push += dir * f * uRadius * 0.6;
    push += vec2(-dir.y, dir.x) * f * uRadius * 0.22 * (aRand.w - 0.5);
    lift += f * uRadius * 0.3 * (0.3 + aRand.z);
    prox = max(prox, f);
  }
  p.xy += push;
  p.z += lift;

  // ---- tap / click shockwave
  if (uBurst.z >= 0.0) {
    vec2 d = home.xy - uBurst.xy;
    float dist = length(d);
    float rad = uBurst.z * 900.0;
    float rd = (dist - rad) / 110.0;
    float ring = exp(-rd * rd) * exp(-uBurst.z * 1.8);
    vec2 dir = d / (dist + 0.001);
    p.xy += dir * ring * 90.0;
    p.z += ring * 120.0 * aRand.z;
    prox = max(prox, ring);
  }

  float edge = smoothstep(0.0, 0.18, lc) * (1.0 - smoothstep(0.3, 0.85, lc));
  vGlow = clamp(band * 0.5 + edge * 1.1 + prox * 0.6 + travel * 0.8, 0.0, 1.4);
  vAlpha = (1.0 - smoothstep(0.55, 1.0, lc)) * smoothstep(0.0, 0.18, e);
  vColor = aColor;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float vary = 0.74 + fract(aRand.x * 7.31 + aRand.y * 3.7) * 0.56;
  float size = uDotPx * uDPR * vary * (1.0 + vGlow * 0.45) * (uCamZ / -mv.z);
  size *= mix(0.25, 1.0, smoothstep(0.0, 0.35, e));
  size *= mix(1.0, 0.45, lc);

#ifdef GLOW
  size *= 4.6;
  if (vGlow < 0.04 || vAlpha < 0.01) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
#else
  if (vAlpha < 0.01) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
#endif

  gl_PointSize = min(size, 56.0);
  gl_Position = projectionMatrix * mv;
}
`

const FRAG = /* glsl */ `
uniform vec3 uGlowColor;
varying vec3 vColor;
varying float vAlpha;
varying float vGlow;

void main() {
  vec2 c = vec2(gl_PointCoord.x - 0.5, 0.5 - gl_PointCoord.y);
  float d = length(c);

#ifdef GLOW
  float g = exp(-d * d * 18.0);
  vec3 gc = mix(vColor, uGlowColor, 0.65);
  float a = g * clamp(vGlow, 0.0, 1.2) * vAlpha * 0.55;
  gl_FragColor = vec4(gc, a);
#else
  if (d > 0.5) discard;
  if (vAlpha < 0.999) {
    float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
    if (n > vAlpha) discard;
  }
  float h = sqrt(max(0.0, 1.0 - 4.0 * d * d));
  vec3 nrm = normalize(vec3(c * 2.0, h));
  vec3 L = normalize(vec3(-0.35, 0.55, 0.75));
  float diff = clamp(dot(nrm, L), 0.0, 1.0);
  float spec = pow(clamp(dot(reflect(-L, nrm), vec3(0.0, 0.0, 1.0)), 0.0, 1.0), 18.0);
  vec3 col = vColor * (0.5 + 0.8 * diff) + spec * 0.32;
  col = mix(col, uGlowColor, clamp(vGlow, 0.0, 1.0) * 0.5);
  gl_FragColor = vec4(col, 1.0);
#endif
}
`

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))

/* ------------------- static fallback (no WebGL) ------------------- */
function mountStatic(host: HTMLElement, fitRef?: RefObject<HTMLElement | null>) {
  const canvas = document.createElement('canvas')
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block'
  host.appendChild(canvas)
  let textImg: HTMLImageElement | null = null
  let dead = false

  const draw = () => {
    const hr = host.getBoundingClientRect()
    const ctx = canvas.getContext('2d')
    if (!ctx || hr.width < 2 || hr.height < 2) return
    const fit = fitRef?.current
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.max(1, Math.round(hr.width * dpr))
    canvas.height = Math.max(1, Math.round(hr.height * dpr))

    let w = 0
    let ox = 0
    let oy = 0
    if (fit && fit.getBoundingClientRect().width > 10) {
      const fr = fit.getBoundingClientRect()
      w = Math.min(fr.width, (fr.height * VB_W) / VB_H)
      ox = fr.left - hr.left + (fr.width - w) / 2
      oy = fr.top - hr.top + (fr.height - (w * VB_H) / VB_W) / 2
    } else {
      const isMobile = hr.width <= 768
      w = isMobile ? Math.min(hr.width * 0.72, 320) : Math.min(hr.width * 0.38, 480)
      ox = isMobile ? (hr.width - w) / 2 : hr.width * 0.72 - w / 2
      oy = isMobile ? hr.height * 0.28 - (w * VB_H) / VB_W / 2 : (hr.height - (w * VB_H) / VB_W) / 2
    }
    const s = w / VB_W
    ctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * ox, dpr * oy)
    ;[...LAYERS].sort((a, b) => a.z1 - b.z1).forEach((L) => {
      if (L.kind === 'text') {
        if (textImg) ctx.drawImage(textImg, 0, 0, VB_W, VB_H)
        return
      }
      ctx.fillStyle = L.color
      ctx.strokeStyle = L.color
      ctx.lineWidth = L.width ?? 6
      ctx.lineCap = 'round'
      L.paths.forEach((d) => {
        const p = new Path2D(d)
        if (L.kind === 'fill') ctx.fill(p)
        else ctx.stroke(p)
      })
    })
  }

  loadTextImage().then((img) => {
    if (dead) return
    textImg = img
    draw()
  })
  const ro = new ResizeObserver(draw)
  ro.observe(host)
  if (fitRef?.current) ro.observe(fitRef.current)
  draw()

  return () => {
    dead = true
    ro.disconnect()
    canvas.remove()
  }
}

/* ============================== component ============================== */

export default function HeroParticles({ fitRef }: { fitRef?: RefObject<HTMLElement | null> } = {}) {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const section = (host.closest('section') as HTMLElement | null) ?? host

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: 'high-performance',
      })
    } catch {
      return mountStatic(host, fitRef)
    }
    renderer.setClearColor(0x000000, 0)
    renderer.toneMapping = THREE.NoToneMapping
    renderer.domElement.style.cssText =
      'position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y'
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(FOV, 1, 10, 8000)
    const group = new THREE.Group()
    scene.add(group)

    const uniforms = {
      uTime: { value: 0 },
      uAssemble: { value: reduce ? 1 : 0 },
      uDissolve: { value: 0 },
      uSweep: { value: -1 },
      uDotPx: { value: 2 },
      uDPR: { value: 1 },
      uCamZ: { value: 1500 },
      uRadius: { value: 100 },
      uTrail: { value: Array.from({ length: TRAIL }, () => new THREE.Vector3(0, 0, 0)) },
      uBurst: { value: new THREE.Vector3(0, 0, -1) },
      uGlowColor: { value: new THREE.Color('#ffd79a') },
    }

    const solidMat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: false,
      depthTest: true,
      depthWrite: true,
    })
    const glowMat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERT,
      fragmentShader: FRAG,
      defines: { GLOW: 1 },
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })

    const emptyGeo = new THREE.BufferGeometry()
    const solid = new THREE.Points(emptyGeo, solidMat)
    const glow = new THREE.Points(emptyGeo, glowMat)
    solid.frustumCulled = false
    glow.frustumCulled = false
    glow.renderOrder = 2
    group.add(solid, glow)

    /* ---- state ---- */
    let disposed = false
    let raf = 0
    let visible = true
    let W = 1
    let H = 1
    let scale = 1
    let baseX = 0
    let baseY = 0
    let builtSpacing = 0
    let buildToken = 0
    let ready = false
    let introStart = 0
    let introEnd = 0
    let textImg: HTMLImageElement | null = null
    let geo: THREE.BufferGeometry | null = null
    let dis = 0
    let tiltX = 0
    let tiltY = 0
    let burstStart = -1
    let lastTrailPush = 0
    const t0 = performance.now()
    let lastMs = t0

    const ptr = { x: 0, y: 0, active: false, inside: false, norm: { x: 0, y: 0 }, mouseSeen: false }

    /* ---- geometry (re)build ---- */
    const buildGeometry = async (spacingCss: number) => {
      const token = ++buildToken
      if (!textImg) textImg = await loadTextImage()
      if (disposed || token !== buildToken) return
      const s = sampleLogo(spacingCss / scale, textImg)
      if (disposed || token !== buildToken) return
      const g = new THREE.BufferGeometry()
      g.setAttribute('position', new THREE.BufferAttribute(s.pos, 3))
      g.setAttribute('aColor', new THREE.BufferAttribute(s.col, 3))
      g.setAttribute('aRand', new THREE.BufferAttribute(s.rnd, 4))
      g.setAttribute('aT', new THREE.BufferAttribute(s.t, 1))
      g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 4000)
      solid.geometry = g
      glow.geometry = g
      if (geo) geo.dispose()
      geo = g
      builtSpacing = spacingCss
      uniforms.uDotPx.value = spacingCss * 0.98
      if (!ready) {
        ready = true
        const now = performance.now()
        introStart = now + 200
        introEnd = introStart + INTRO_MS
      }
    }

    /* ---- layout: fit the logo inside the CSS-defined stage ---- */
    const layout = () => {
      const hr = host.getBoundingClientRect()
      if (hr.width < 2 || hr.height < 2) return

      W = hr.width
      H = hr.height
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5)
      renderer.setPixelRatio(dpr)
      renderer.setSize(W, H, false)
      camera.aspect = W / H
      camera.position.z = H / 2 / Math.tan((FOV * Math.PI) / 360)
      camera.near = 10
      camera.far = camera.position.z * 6
      camera.updateProjectionMatrix()

      const fit = fitRef?.current
      let logoW = 0
      let cx = 0
      let cy = 0

      if (fit && fit.getBoundingClientRect().width > 10) {
        const fr = fit.getBoundingClientRect()
        logoW = Math.max(1, Math.min(fr.width, (fr.height * VB_W) / VB_H))
        cx = fr.left + fr.width / 2 - hr.left
        cy = fr.top + fr.height / 2 - hr.top
      } else {
        const isMobile = W <= 768
        if (isMobile) {
          logoW = Math.min(W * 0.65, H * 0.33, 270)
          cx = W * 0.5
          cy = H * 0.25
        } else {
          logoW = Math.min(W * 0.40, H * 0.70, 540)
          cx = W * 0.68
          cy = H * 0.5
        }
      }

      scale = logoW / VB_W
      baseX = cx - W / 2
      baseY = -(cy - H / 2)
      group.scale.setScalar(scale)
      group.position.set(baseX, baseY, 0)

      uniforms.uDPR.value = dpr
      uniforms.uCamZ.value = camera.position.z
      const radiusPx = clamp(logoW * 0.2, 56, 150)
      uniforms.uRadius.value = radiusPx / scale

      const spacing = clamp(logoW / 260, 1.35, 2.4)
      if (!builtSpacing || Math.abs(spacing - builtSpacing) / builtSpacing > 0.18) {
        void buildGeometry(spacing)
      }
    }

    let layoutTimer = 0
    const scheduleLayout = () => {
      window.clearTimeout(layoutTimer)
      layoutTimer = window.setTimeout(layout, 60)
    }
    const ro = new ResizeObserver(scheduleLayout)
    ro.observe(host)
    if (fitRef?.current) ro.observe(fitRef.current)
    window.addEventListener('orientationchange', scheduleLayout)
    layout()

    /* ---- pointer: cursor and touch ---- */
    const toLocal = (px: number, py: number) => ({
      x: (px - W / 2 - group.position.x) / scale,
      y: (-(py - H / 2) - group.position.y) / scale,
    })
    const updatePointer = (e: PointerEvent) => {
      const r = host.getBoundingClientRect()
      ptr.x = e.clientX - r.left
      ptr.y = e.clientY - r.top
      ptr.inside = ptr.x >= 0 && ptr.y >= 0 && ptr.x <= r.width && ptr.y <= r.height
      ptr.active = ptr.inside
      if (e.pointerType === 'mouse') ptr.mouseSeen = true
      ptr.norm.x = clamp((ptr.x / r.width) * 2 - 1, -1, 1)
      ptr.norm.y = clamp((ptr.y / r.height) * 2 - 1, -1, 1)
    }
    const onMove = (e: PointerEvent) => updatePointer(e)
    const onDown = (e: PointerEvent) => {
      updatePointer(e)
      const target = e.target as Element | null
      if (!ptr.inside || (target && target.closest('a,button,input,textarea,select,label'))) return
      const l = toLocal(ptr.x, ptr.y)
      uniforms.uBurst.value.set(l.x, l.y, 0)
      burstStart = performance.now()
    }
    const onUp = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') ptr.active = false
    }
    const onLeave = () => {
      ptr.active = false
      ptr.mouseSeen = false
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    window.addEventListener('pointercancel', onUp, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)

    /* ---- render loop ---- */
    const trail = uniforms.uTrail.value
    const tick = (nowMs: number) => {
      raf = requestAnimationFrame(tick)
      const dt = clamp((nowMs - lastMs) / 1000, 0.001, 0.05)
      lastMs = nowMs
      if (!ready) return

      const t = (nowMs - t0) / 1000
      uniforms.uTime.value = t

      // intro
      if (!reduce) uniforms.uAssemble.value = clamp((nowMs - introStart) / INTRO_MS, 0, 1)
      const introDone = nowMs >= introEnd

      // scroll disintegration, eased so it never feels steppy
      const r = section.getBoundingClientRect()
      const target = clamp(-r.top / Math.max(1, r.height * 0.7), 0, 1)
      dis += (target - dis) * (1 - Math.exp(-dt * 8))
      uniforms.uDissolve.value = dis < 0.001 ? 0 : dis

      // warm sweep every few seconds once assembled
      if (!reduce && introDone) {
        const phase = (((nowMs - introEnd) / 1000) % 8) / 8
        uniforms.uSweep.value = phase * 1.6 - 0.3
      } else {
        uniforms.uSweep.value = -1
      }

      // shockwave age
      if (burstStart >= 0) {
        const age = (nowMs - burstStart) / 1000
        if (age > 3) {
          burstStart = -1
          uniforms.uBurst.value.z = -1
        } else uniforms.uBurst.value.z = age
      }

      // pointer wake: head follows the pointer, older points fade where they were
      const head = trail[0]
      if (ptr.active) {
        const l = toLocal(ptr.x, ptr.y)
        if (nowMs - lastTrailPush > 30) {
          const dx = l.x - head.x
          const dy = l.y - head.y
          if (head.z > 0.05 && dx * dx + dy * dy > 36) {
            for (let i = TRAIL - 1; i > 1; i--) trail[i].copy(trail[i - 1])
            trail[1].copy(head)
            trail[1].z = Math.min(0.8, head.z)
          }
          lastTrailPush = nowMs
        }
        head.x = l.x
        head.y = l.y
        head.z += (1 - head.z) * (1 - Math.exp(-dt * 14))
      } else {
        head.z *= Math.exp(-dt * 5)
      }
      for (let i = 1; i < TRAIL; i++) trail[i].z *= Math.exp(-dt * 3.4)

      // gentle 3D tilt and float
      if (!reduce) {
        const tx = ptr.mouseSeen || ptr.active ? ptr.norm.y * -0.1 : 0
        const ty = (ptr.mouseSeen || ptr.active ? ptr.norm.x * 0.2 : 0) + Math.sin(t * 0.5) * 0.035
        const k = 1 - Math.exp(-dt * 3.5)
        tiltX += (tx + Math.cos(t * 0.4) * 0.02 - tiltX) * k
        tiltY += (ty - tiltY) * k
        group.rotation.set(tiltX, tiltY, 0)
        group.position.y = baseY + Math.sin(t * 1.1) * 3
      }

      renderer.render(scene, camera)
    }

    const start = () => {
      if (raf || disposed) return
      lastMs = performance.now()
      raf = requestAnimationFrame(tick)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible && !document.hidden) start()
        else stop()
      },
      { rootMargin: '80px' }
    )
    io.observe(host)
    const onVis = () => {
      if (document.hidden) stop()
      else if (visible) start()
    }
    document.addEventListener('visibilitychange', onVis)

    const onLost = (e: Event) => {
      e.preventDefault()
      stop()
    }
    const onRestored = () => {
      layout()
      if (visible) start()
    }
    renderer.domElement.addEventListener('webglcontextlost', onLost)
    renderer.domElement.addEventListener('webglcontextrestored', onRestored)

    start()

    return () => {
      disposed = true
      stop()
      window.clearTimeout(layoutTimer)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('orientationchange', scheduleLayout)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('visibilitychange', onVis)
      renderer.domElement.removeEventListener('webglcontextlost', onLost)
      renderer.domElement.removeEventListener('webglcontextrestored', onRestored)
      if (geo) geo.dispose()
      emptyGeo.dispose()
      solidMat.dispose()
      glowMat.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    }
  }, [fitRef])

  return (
    <div
      ref={hostRef}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
    />
  )
}
