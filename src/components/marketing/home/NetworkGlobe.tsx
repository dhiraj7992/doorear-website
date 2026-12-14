'use client'

import { useEffect, useRef } from 'react'

/**
 * Lightweight 3D "network globe" rendered on a 2D canvas (no WebGL / three.js).
 * A Fibonacci dot sphere rotates gently around India; Indian hub cities are
 * linked by lifted great-circle arcs with parcels travelling along them.
 * Pauses off-screen and when the tab is hidden; draws one static frame for
 * prefers-reduced-motion.
 */

type Hub = { name: string; lat: number; lon: number; accent?: boolean }

const HUBS: Hub[] = [
  { name: 'Delhi', lat: 28.61, lon: 77.21, accent: true },
  { name: 'Mumbai', lat: 19.08, lon: 72.88, accent: true },
  { name: 'Bengaluru', lat: 12.97, lon: 77.59, accent: true },
  { name: 'Chennai', lat: 13.08, lon: 80.27 },
  { name: 'Kolkata', lat: 22.57, lon: 88.36 },
  { name: 'Hyderabad', lat: 17.38, lon: 78.49 },
  { name: 'Ahmedabad', lat: 23.02, lon: 72.57 },
  { name: 'Jaipur', lat: 26.91, lon: 75.79 },
  { name: 'Lucknow', lat: 26.85, lon: 80.95 },
  { name: 'Raipur', lat: 21.25, lon: 81.63 },
  { name: 'Guwahati', lat: 26.14, lon: 91.74 },
  { name: 'Pune', lat: 18.52, lon: 73.86 },
]

const ROUTES: [number, number][] = [
  [0, 1], [0, 4], [1, 2], [2, 3], [0, 7], [1, 6], [5, 9], [9, 0],
  [4, 10], [8, 4], [2, 5], [11, 5], [6, 0], [3, 4],
]

type V3 = [number, number, number]

function toVec(lat: number, lon: number): V3 {
  const la = (lat * Math.PI) / 180
  const lo = (lon * Math.PI) / 180
  return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)]
}

function slerp(a: V3, b: V3, t: number): V3 {
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))
  const om = Math.acos(dot)
  if (om < 1e-4) return a
  const s = Math.sin(om)
  const k1 = Math.sin((1 - t) * om) / s
  const k2 = Math.sin(t * om) / s
  return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2]
}

export default function NetworkGlobe({
  className,
  centerX = 0.5,
  centerY = 0.5,
  radius = 0.44,
}: {
  className?: string
  /** Globe centre as a fraction of canvas width / height */
  centerX?: number
  centerY?: number
  /** Radius as a fraction of the shorter canvas side */
  radius?: number
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const N = window.innerWidth < 768 ? 700 : 1300
    const pts: V3[] = []
    const golden = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const th = golden * i
      pts.push([Math.cos(th) * r, y, Math.sin(th) * r])
    }
    const hubs = HUBS.map((h) => ({ ...h, v: toVec(h.lat, h.lon) }))
    const routes = ROUTES.map(([a, b], i) => ({ a: hubs[a].v, b: hubs[b].v, offset: (i * 0.137) % 1, speed: 0.06 + (i % 4) * 0.015 }))

    let w = 0
    let h = 0
    let dpr = 1
    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    // Face India (≈80°E, 22°N) toward the viewer, then sway around it.
    const baseYaw = (-80 * Math.PI) / 180
    const basePitch = (22 * Math.PI) / 180
    let mx = 0
    let my = 0
    let tmx = 0
    let tmy = 0

    const project = (v: V3, yaw: number, pitch: number, R: number, cx: number, cy: number) => {
      const cyw = Math.cos(yaw)
      const syw = Math.sin(yaw)
      const x1 = v[0] * cyw + v[2] * syw
      const z1 = -v[0] * syw + v[2] * cyw
      const cp = Math.cos(pitch)
      const sp = Math.sin(pitch)
      const y2 = v[1] * cp - z1 * sp
      const z2 = v[1] * sp + z1 * cp
      const persp = 1 / (1 - z2 * 0.18)
      return { x: cx + x1 * R * persp, y: cy - y2 * R * persp, z: z2, s: persp }
    }

    const draw = (time: number) => {
      const t = time / 1000
      mx += (tmx - mx) * 0.05
      my += (tmy - my) * 0.05
      const yaw = baseYaw + Math.sin(t * 0.12) * 0.42 + mx * 0.35
      const pitch = basePitch + Math.sin(t * 0.09) * 0.06 + my * 0.2
      const R = Math.min(w, h) * radius
      const cx = w * centerX
      const cy = h * centerY

      ctx.clearRect(0, 0, w, h)

      // atmosphere glow
      const g = ctx.createRadialGradient(cx, cy, R * 0.75, cx, cy, R * 1.1)
      g.addColorStop(0, 'rgba(37,99,235,0.10)')
      g.addColorStop(1, 'rgba(37,99,235,0)')
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(cx, cy, R * 1.1, 0, Math.PI * 2)
      ctx.fill()

      // sphere dots
      for (const p of pts) {
        const q = project(p, yaw, pitch, R, cx, cy)
        const front = (q.z + 1) / 2
        const a = 0.08 + front * front * 0.62
        const size = (0.55 + front * 1.05) * q.s
        ctx.fillStyle = `rgba(37,99,235,${a.toFixed(3)})`
        ctx.fillRect(q.x - size / 2, q.y - size / 2, size, size)
      }

      // route arcs
      for (const r of routes) {
        const seg = 36
        ctx.beginPath()
        let visible = false
        for (let i = 0; i <= seg; i++) {
          const k = i / seg
          const base = slerp(r.a, r.b, k)
          const lift = 1 + Math.sin(Math.PI * k) * 0.14
          const q = project([base[0] * lift, base[1] * lift, base[2] * lift], yaw, pitch, R, cx, cy)
          if (q.z > -0.15) visible = true
          if (i === 0) ctx.moveTo(q.x, q.y)
          else ctx.lineTo(q.x, q.y)
        }
        if (!visible) continue
        const qa = project(r.a, yaw, pitch, R, cx, cy)
        const qb = project(r.b, yaw, pitch, R, cx, cy)
        const lg = ctx.createLinearGradient(qa.x, qa.y, qb.x, qb.y)
        lg.addColorStop(0, 'rgba(37,99,235,0.75)')
        lg.addColorStop(1, 'rgba(245,158,11,0.75)')
        ctx.strokeStyle = lg
        ctx.lineWidth = 1.3
        ctx.stroke()

        // travelling parcel
        const k = reduce ? 0.5 : (t * r.speed + r.offset) % 1
        const base = slerp(r.a, r.b, k)
        const lift = 1 + Math.sin(Math.PI * k) * 0.14
        const q = project([base[0] * lift, base[1] * lift, base[2] * lift], yaw, pitch, R, cx, cy)
        if (q.z > -0.1) {
          ctx.fillStyle = 'rgba(255,255,255,0.95)'
          ctx.beginPath()
          ctx.arc(q.x, q.y, 2.4, 0, Math.PI * 2)
          ctx.fill()
          ctx.fillStyle = 'rgba(37,99,235,0.35)'
          ctx.beginPath()
          ctx.arc(q.x, q.y, 6, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // hubs
      for (const hub of hubs) {
        const q = project(hub.v, yaw, pitch, R, cx, cy)
        if (q.z < 0) continue
        const pulse = reduce ? 0.5 : (Math.sin(t * 2 + hub.lon) + 1) / 2
        ctx.fillStyle = hub.accent ? 'rgba(245,158,11,0.22)' : 'rgba(37,99,235,0.18)'
        ctx.beginPath()
        ctx.arc(q.x, q.y, 6 + pulse * 6, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = hub.accent ? '#f59e0b' : '#2563eb'
        ctx.beginPath()
        ctx.arc(q.x, q.y, 3.2, 0, Math.PI * 2)
        ctx.fill()
        if (hub.accent && w > 360) {
          ctx.font = '600 11px ui-sans-serif, system-ui, sans-serif'
          ctx.fillStyle = 'rgba(15,23,42,0.7)'
          ctx.fillText(hub.name, q.x + 9, q.y + 4)
        }
      }
    }

    let raf = 0
    let running = false
    const loop = (time: number) => {
      draw(time)
      raf = requestAnimationFrame(loop)
    }
    const start = () => {
      if (running || reduce) return
      running = true
      raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    draw(0)
    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()))
    io.observe(canvas)
    const onVis = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVis)
    const onMove = (e: PointerEvent) => {
      tmx = (e.clientX / window.innerWidth - 0.5) * 2
      tmy = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    const ro = new ResizeObserver(() => {
      resize()
      if (!running) draw(performance.now())
    })
    ro.observe(canvas)

    return () => {
      stop()
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('pointermove', onMove)
    }
  }, [centerX, centerY, radius])

  return <canvas ref={canvasRef} aria-hidden className={className} />
}
