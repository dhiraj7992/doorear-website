'use client'

/**
 * Photoreal-style parcel for the homepage scroll story (client only, lazy).
 * One Doorear shipment box changes scene as the visitor scrolls:
 * 0 booked → 1 origin hub (conveyor + scan) → 2 linehaul (night, SLA dial)
 * → 3 destination hub (sorting tote, top view) → 4 delivered (doorstep, POD).
 * `stageRef` holds the eased chapter value (0..4) written by the page.
 */

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const BLUE = '#2563eb'
const SLATE = '#0f172a'
const AMBER = '#f59e0b'
const EMERALD = '#059669'
const FONT = '"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif'

// Box size (metres-ish): length x height x depth
const BW = 2.4
const BH = 1.7
const BD = 1.8
const FLOOR = -BH / 2

/** Weight of chapter i at staged value s (1 on the chapter, 0 one chapter away). */
const w = (s: number, i: number) => Math.max(0, 1 - Math.abs(s - i))
const lerp = THREE.MathUtils.lerp

/* ------------------------------------------------------------ textures */

function rng(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}

function paintCardboard(c: CanvasRenderingContext2D, W: number, H: number, seed: number) {
  const r = rng(seed)
  const g = c.createLinearGradient(0, 0, W, H)
  g.addColorStop(0, '#cda57a')
  g.addColorStop(1, '#c39a6e')
  c.fillStyle = g
  c.fillRect(0, 0, W, H)
  // fibres
  for (let i = 0; i < 260; i++) {
    c.strokeStyle = `rgba(${r() > 0.5 ? '255,236,205' : '120,82,46'},${0.04 + r() * 0.06})`
    c.lineWidth = 0.6 + r() * 1.2
    const y = r() * H
    c.beginPath()
    c.moveTo(r() * W, y)
    c.lineTo(r() * W, y + (r() - 0.5) * 6)
    c.stroke()
  }
  // speckles
  for (let i = 0; i < W * H * 0.012; i++) {
    const v = r()
    c.fillStyle = v > 0.5 ? `rgba(95,62,32,${0.08 + r() * 0.12})` : `rgba(255,240,215,${0.06 + r() * 0.1})`
    c.fillRect(r() * W, r() * H, 1 + r() * 1.6, 1 + r() * 1.6)
  }
  // edge wear
  const v = c.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.75)
  v.addColorStop(0, 'rgba(0,0,0,0)')
  v.addColorStop(1, 'rgba(80,50,25,0.18)')
  c.fillStyle = v
  c.fillRect(0, 0, W, H)
}

function barcode(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, seed: number) {
  const r = rng(seed)
  let cx = x
  c.fillStyle = '#111827'
  while (cx < x + w) {
    const bw = 2 + Math.floor(r() * 3) * 2
    if (r() > 0.42) c.fillRect(cx, y, bw, h)
    cx += bw + 2
  }
}

function makeTex(W: number, H: number, draw: (c: CanvasRenderingContext2D) => void) {
  const cv = document.createElement('canvas')
  cv.width = W
  cv.height = H
  draw(cv.getContext('2d')!)
  const t = new THREE.CanvasTexture(cv)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}

function useBoxTextures() {
  return useMemo(() => {
    const front = makeTex(1200, 850, (c) => {
      paintCardboard(c, 1200, 850, 3)
      // shipping label
      c.save()
      c.translate(150, 150)
      c.rotate(-0.012)
      c.shadowColor = 'rgba(60,40,20,0.35)'
      c.shadowBlur = 14
      c.shadowOffsetY = 4
      c.fillStyle = '#fbfbf8'
      c.fillRect(0, 0, 560, 560)
      c.shadowColor = 'transparent'
      c.fillStyle = BLUE
      c.beginPath()
      c.roundRect(28, 26, 64, 64, 14)
      c.fill()
      c.fillStyle = AMBER
      c.fillRect(48, 46, 24, 24)
      c.fillStyle = SLATE
      c.font = `800 44px ${FONT}`
      c.textBaseline = 'middle'
      c.fillText('Doorear', 108, 60)
      c.font = `700 20px ${FONT}`
      c.fillStyle = '#475569'
      c.fillText('SURFACE · PREPAID', 360, 60)
      c.fillStyle = '#111827'
      c.fillRect(28, 108, 504, 3)
      c.font = `800 78px ${FONT}`
      c.fillStyle = SLATE
      c.fillText('DEL → BOM', 28, 168)
      c.font = `600 22px ${FONT}`
      c.fillStyle = '#334155'
      c.fillText('FROM  Seller, New Delhi 110001', 30, 230)
      c.fillText('TO      Customer, Mumbai 400001', 30, 264)
      barcode(c, 30, 300, 380, 120, 29499)
      c.font = `700 26px ui-monospace, SFMono-Regular, Menlo, monospace`
      c.fillStyle = SLATE
      c.fillText('AWB 2949 9001 77', 30, 448)
      // QR-like block
      const r = rng(7)
      for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) if (r() > 0.45) c.fillRect(436 + i * 10, 302 + j * 10, 10, 10)
      c.fillRect(436, 302, 30, 30)
      c.fillRect(496, 302, 30, 30)
      c.fillRect(436, 362, 30, 30)
      c.fillStyle = BLUE
      c.fillRect(28, 486, 504, 46)
      c.fillStyle = '#fff'
      c.font = `700 22px ${FONT}`
      c.fillText('Bag B-12 · Manifest M-208 · 1.8 kg', 44, 510)
      c.restore()
      // printed handling marks
      c.strokeStyle = 'rgba(70,44,22,0.75)'
      c.fillStyle = 'rgba(70,44,22,0.75)'
      c.lineWidth = 7
      for (const x of [900, 980]) {
        c.beginPath()
        c.moveTo(x, 320)
        c.lineTo(x, 200)
        c.stroke()
        c.beginPath()
        c.moveTo(x - 26, 230)
        c.lineTo(x, 190)
        c.lineTo(x + 26, 230)
        c.fill()
      }
      c.font = `800 30px ${FONT}`
      c.fillText('THIS WAY UP', 850, 370)
    })

    const side = makeTex(900, 850, (c) => {
      paintCardboard(c, 900, 850, 11)
      c.fillStyle = 'rgba(70,44,22,0.78)'
      c.font = `800 120px ${FONT}`
      c.textAlign = 'center'
      c.fillText('Doorear', 450, 560)
      c.font = `700 36px ${FONT}`
      c.fillText('courier & 3PL logistics OS', 450, 630)
    })

    const top = makeTex(1200, 900, (c) => {
      paintCardboard(c, 1200, 900, 19)
      c.strokeStyle = 'rgba(80,50,25,0.45)'
      c.lineWidth = 3
      c.beginPath()
      c.moveTo(0, 450)
      c.lineTo(1200, 450)
      c.stroke()
    })

    const plain = makeTex(512, 512, (c) => paintCardboard(c, 512, 512, 23))

    const stamp = makeTex(512, 512, (c) => {
      c.clearRect(0, 0, 512, 512)
      c.strokeStyle = EMERALD
      c.lineWidth = 26
      c.beginPath()
      c.arc(256, 256, 210, 0, Math.PI * 2)
      c.stroke()
      c.lineWidth = 8
      c.beginPath()
      c.arc(256, 256, 170, 0, Math.PI * 2)
      c.stroke()
      c.lineWidth = 34
      c.lineCap = 'round'
      c.lineJoin = 'round'
      c.beginPath()
      c.moveTo(170, 262)
      c.lineTo(234, 324)
      c.lineTo(352, 196)
      c.stroke()
      c.fillStyle = EMERALD
      c.font = `800 44px ${FONT}`
      c.textAlign = 'center'
      c.fillText('DELIVERED', 256, 420)
      c.font = `700 30px ${FONT}`
      c.fillText('POD · OTP', 256, 128)
    })

    const mat = makeTex(512, 256, (c) => {
      const r = rng(5)
      c.fillStyle = '#8a6a45'
      c.fillRect(0, 0, 512, 256)
      for (let i = 0; i < 9000; i++) {
        c.fillStyle = `rgba(${r() > 0.5 ? '60,40,20' : '190,150,100'},${0.2 + r() * 0.3})`
        c.fillRect(r() * 512, r() * 256, 1, 3 + r() * 4)
      }
      c.strokeStyle = 'rgba(40,25,10,0.5)'
      c.lineWidth = 10
      c.strokeRect(14, 14, 484, 228)
    })

    return { front, side, top, plain, stamp, mat }
  }, [])
}

/* --------------------------------------------------------------- parcel */

function Parcel({ stage, tex }: { stage: React.RefObject<number>; tex: ReturnType<typeof useBoxTextures> }) {
  const g = useRef<THREE.Group>(null)
  const stampMat = useRef<THREE.MeshStandardMaterial>(null)
  const stampMesh = useRef<THREE.Mesh>(null)
  const geo = useMemo(() => new RoundedBoxGeometry(BW, BH, BD, 4, 0.045), [])
  const mats = useMemo(() => {
    const m = (map: THREE.Texture) => new THREE.MeshStandardMaterial({ map, roughness: 0.88, metalness: 0 })
    // +x, -x, +y, -y, +z (front, label), -z
    return [m(tex.side), m(tex.side), m(tex.top), m(tex.plain), m(tex.front), m(tex.plain)]
  }, [tex])
  const tapeMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#d7b48a',
        roughness: 0.22,
        clearcoat: 1,
        clearcoatRoughness: 0.15,
        transparent: true,
        opacity: 0.82,
      }),
    [],
  )

  useFrame((state) => {
    const s = stage.current ?? 0
    const grp = g.current
    if (!grp) return
    // pose per chapter
    const ry = -0.42 * w(s, 0) + 0.0 * w(s, 1) + 0.55 * w(s, 2) + 0.12 * w(s, 3) - 0.28 * w(s, 4)
    const x = 0
    const y = 0.04 * Math.sin(state.clock.elapsedTime * 1.4) * w(s, 2)
    grp.rotation.set(0, ry, 0)
    grp.position.set(x, y, 0)
    // POD stamp
    const k = Math.max(0, (s - 3.55) / 0.45)
    if (stampMat.current) stampMat.current.opacity = Math.min(1, k) * 0.92
    if (stampMesh.current) stampMesh.current.scale.setScalar(1.25 - 0.25 * Math.min(1, k))
  })

  return (
    <group ref={g}>
      <mesh geometry={geo} material={mats} castShadow receiveShadow />
      {/* tape: top seam + down both short ends */}
      <mesh material={tapeMat} position={[0, BH / 2 + 0.004, 0]} castShadow>
        <boxGeometry args={[BW + 0.012, 0.006, 0.48]} />
      </mesh>
      {[-1, 1].map((sgn) => (
        <mesh key={sgn} material={tapeMat} position={[sgn * (BW / 2 + 0.004), BH / 2 - 0.32, 0]}>
          <boxGeometry args={[0.006, 0.64, 0.48]} />
        </mesh>
      ))}
      {/* POD stamp on the front face, right of the label */}
      <mesh ref={stampMesh} position={[0.62, -0.05, BD / 2 + 0.006]} rotation={[0, 0, 0.18]}>
        <planeGeometry args={[0.78, 0.78]} />
        <meshStandardMaterial ref={stampMat} map={tex.stamp} transparent opacity={0} roughness={0.7} depthWrite={false} />
      </mesh>
    </group>
  )
}

/* ------------------------------------------------- chapter 1: conveyor */

function Conveyor({ stage }: { stage: React.RefObject<number> }) {
  const g = useRef<THREE.Group>(null)
  const rollers = useRef<THREE.InstancedMesh>(null)
  const beam = useRef<THREE.Mesh>(null)
  const beamMat = useRef<THREE.MeshBasicMaterial>(null)
  const glowMat = useRef<THREE.MeshBasicMaterial>(null)
  const N = 22
  const R = 0.12
  const xs = useMemo(() => Array.from({ length: N }, (_, i) => -5.2 + i * 0.5), [])
  const m = useMemo(() => new THREE.Object3D(), [])

  useFrame((state) => {
    const s = stage.current ?? 0
    const k = w(s, 1)
    const grp = g.current
    if (!grp) return
    grp.visible = k > 0.01
    if (!grp.visible) return
    grp.position.y = FLOOR - R - (1 - k) * 2.4
    const t = state.clock.elapsedTime
    xs.forEach((x, i) => {
      m.position.set(x, 0, 0)
      m.rotation.set(Math.PI / 2, 0, -t * 3)
      m.updateMatrix()
      rollers.current?.setMatrixAt(i, m.matrix)
    })
    if (rollers.current) rollers.current.instanceMatrix.needsUpdate = true
    // laser sweeps over the label
    const sweep = (Math.sin(t * 2.2) * 0.5 + 0.5) * (BH - 0.2) + 0.1
    if (beam.current) beam.current.position.y = sweep
    if (beamMat.current) beamMat.current.opacity = 0.9 * k
    if (glowMat.current) glowMat.current.opacity = 0.06 * k
  })

  return (
    <group ref={g}>
      <instancedMesh ref={rollers} args={[undefined, undefined, N]} castShadow receiveShadow>
        <cylinderGeometry args={[R, R, BD + 0.5, 20]} />
        <meshStandardMaterial color='#cbd5e1' metalness={0.85} roughness={0.28} />
      </instancedMesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0, 0.02, s * (BD / 2 + 0.32)]} castShadow receiveShadow>
          <boxGeometry args={[11, 0.34, 0.12]} />
          <meshStandardMaterial color={BLUE} metalness={0.3} roughness={0.35} />
        </mesh>
      ))}
      {[-4.6, -1.6, 1.6, 4.6].map((x) =>
        [-1, 1].map((s) => (
          <mesh key={`${x}${s}`} position={[x, -1.1, s * (BD / 2 + 0.32)]} castShadow>
            <boxGeometry args={[0.12, 2.2, 0.12]} />
            <meshStandardMaterial color='#94a3b8' metalness={0.6} roughness={0.4} />
          </mesh>
        )),
      )}
      {/* scanner arch */}
      <group position={[0, R, 0]}>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[-BW / 2 - 0.5, BH / 2 + 0.35, s * (BD / 2 + 0.55)]} castShadow>
            <boxGeometry args={[0.22, BH + 0.7, 0.16]} />
            <meshStandardMaterial color={SLATE} metalness={0.5} roughness={0.35} />
          </mesh>
        ))}
        <mesh position={[-BW / 2 - 0.5, BH + 0.72, 0]} castShadow>
          <boxGeometry args={[0.3, 0.22, BD + 1.26]} />
          <meshStandardMaterial color={SLATE} metalness={0.5} roughness={0.35} />
        </mesh>
        <mesh ref={beam} position={[0, 0.8, BD / 2 + 0.02]}>
          <planeGeometry args={[BW + 0.02, 0.016]} />
          <meshBasicMaterial ref={beamMat} color='#ef4444' transparent opacity={0} toneMapped={false} />
        </mesh>
        <mesh position={[0, BH / 2, BD / 2 + 0.015]}>
          <planeGeometry args={[BW, BH]} />
          <meshBasicMaterial ref={glowMat} color='#ef4444' transparent opacity={0} depthWrite={false} toneMapped={false} />
        </mesh>
      </group>
    </group>
  )
}

/* ---------------------------------------------- chapter 2: SLA dial */

function SlaDial({ stage }: { stage: React.RefObject<number> }) {
  const g = useRef<THREE.Group>(null)
  const arcRef = useRef<THREE.Mesh>(null)
  const arcMat = useRef<THREE.MeshStandardMaterial>(null)
  const hand = useRef<THREE.Group>(null)
  const lastQ = useRef(0)
  const ticks = useMemo(() => Array.from({ length: 24 }, (_, i) => (i / 24) * Math.PI * 2), [])
  const RADIUS = 2.15

  useFrame((state) => {
    const s = stage.current ?? 0
    const k = w(s, 2)
    const grp = g.current
    if (!grp) return
    grp.visible = k > 0.01
    if (!grp.visible) return
    grp.scale.setScalar(0.6 + 0.4 * k)
    // progress through the chapter drives the dial: risk (amber) → prioritised (blue)
    const p = THREE.MathUtils.clamp((s - 1.5) / 1.0, 0, 1)
    // Rebuild the arc only when it visibly changes (64 steps), not every frame.
    const q = Math.max(1, Math.round(p * 64))
    if (arcRef.current && q !== lastQ.current) {
      lastQ.current = q
      arcRef.current.geometry.dispose()
      arcRef.current.geometry = new THREE.TorusGeometry(RADIUS, 0.055, 10, Math.max(6, q * 2), (q / 64) * Math.PI * 1.65)
    }
    if (arcMat.current) {
      const c = new THREE.Color(AMBER).lerp(new THREE.Color('#60a5fa'), THREE.MathUtils.clamp((p - 0.55) / 0.3, 0, 1))
      arcMat.current.color.copy(c)
      arcMat.current.emissive.copy(c)
      arcMat.current.emissiveIntensity = 0.9 + Math.sin(state.clock.elapsedTime * 6) * 0.25
      arcMat.current.opacity = k
    }
    if (hand.current) hand.current.rotation.z = -state.clock.elapsedTime * 0.8
  })

  return (
    <group ref={g} position={[0, 0.1, -1.6]}>
      <mesh>
        <torusGeometry args={[RADIUS, 0.022, 10, 128]} />
        <meshStandardMaterial color='#334155' metalness={0.4} roughness={0.4} />
      </mesh>
      <mesh ref={arcRef} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[RADIUS, 0.055, 12, 96, 0.1]} />
        <meshStandardMaterial ref={arcMat} color={AMBER} emissive={AMBER} transparent />
      </mesh>
      {ticks.map((a, i) => (
        <mesh key={i} position={[Math.cos(a) * (RADIUS + 0.22), Math.sin(a) * (RADIUS + 0.22), 0]} rotation={[0, 0, a]}>
          <boxGeometry args={[i % 6 === 0 ? 0.26 : 0.12, 0.03, 0.03]} />
          <meshStandardMaterial color='#94a3b8' emissive='#94a3b8' emissiveIntensity={0.3} />
        </mesh>
      ))}
      <group ref={hand}>
        <mesh position={[0, RADIUS - 0.25, 0]}>
          <sphereGeometry args={[0.06, 16, 12]} />
          <meshStandardMaterial color='#e2e8f0' emissive='#e2e8f0' emissiveIntensity={1.2} toneMapped={false} />
        </mesh>
      </group>
    </group>
  )
}

/* ------------------------------------------ chapter 3: sorting tote */

function Tote({ stage }: { stage: React.RefObject<number> }) {
  const g = useRef<THREE.Group>(null)
  const scan = useRef<THREE.MeshBasicMaterial>(null)
  const scanLine = useRef<THREE.Mesh>(null)
  const TW = BW + 0.5
  const TD = BD + 0.5
  const TH = 1.0
  const T = 0.07
  const plastic = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color: BLUE, roughness: 0.38, clearcoat: 0.6, clearcoatRoughness: 0.3 }),
    [],
  )
  useFrame((state) => {
    const s = stage.current ?? 0
    const k = w(s, 3)
    const grp = g.current
    if (!grp) return
    grp.visible = k > 0.01
    grp.position.y = FLOOR - T - (1 - k) * 2.5
    if (scan.current) scan.current.opacity = k * 0.95
    if (scanLine.current) scanLine.current.position.z = Math.sin(state.clock.elapsedTime * 1.8) * (BD / 2 - 0.05)
  })
  return (
    <group ref={g}>
      <mesh material={plastic} position={[0, T / 2, 0]} receiveShadow castShadow>
        <boxGeometry args={[TW, T, TD]} />
      </mesh>
      {[
        [0, TD / 2, TW, T],
        [0, -TD / 2, TW, T],
      ].map(([x, z, a, b], i) => (
        <mesh key={i} material={plastic} position={[x, TH / 2, z]} castShadow receiveShadow>
          <boxGeometry args={[a, TH, b]} />
        </mesh>
      ))}
      {[-1, 1].map((sgn) => (
        <mesh key={sgn} material={plastic} position={[(sgn * TW) / 2, TH / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[T, TH, TD]} />
        </mesh>
      ))}
      {/* route tag on the tote */}
      <mesh position={[0, TH * 0.55, TD / 2 + T / 2 + 0.004]}>
        <planeGeometry args={[0.9, 0.34]} />
        <meshStandardMaterial color='#ffffff' roughness={0.6} />
      </mesh>
      {/* inward scan glow on top */}
      <mesh ref={scanLine} position={[0, BH + T + 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[BW + 0.1, 0.035]} />
        <meshBasicMaterial ref={scan} color='#34d399' transparent opacity={0} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  )
}

/* -------------------------------------------- chapter 4: the doorstep */

function Doorstep({ stage, mat }: { stage: React.RefObject<number>; mat: THREE.Texture }) {
  const g = useRef<THREE.Group>(null)
  useFrame(() => {
    const s = stage.current ?? 0
    const k = w(s, 4)
    const grp = g.current
    if (!grp) return
    grp.visible = k > 0.01
    grp.position.y = (1 - k) * -3
  })
  return (
    <group ref={g}>
      <mesh position={[0, FLOOR + 0.012, 0.15]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[3.6, 2.6]} />
        <meshStandardMaterial map={mat} roughness={1} />
      </mesh>
      {/* door + frame */}
      <group position={[0.2, FLOOR, -2.1]}>
        <mesh position={[0, 2.3, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.5, 4.6, 0.16]} />
          <meshStandardMaterial color='#f8fafc' roughness={0.55} />
        </mesh>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 1.38, 2.4, 0.06]} castShadow>
            <boxGeometry args={[0.26, 4.8, 0.3]} />
            <meshStandardMaterial color='#334155' roughness={0.5} />
          </mesh>
        ))}
        <mesh position={[0, 4.86, 0.06]} castShadow>
          <boxGeometry args={[3.02, 0.26, 0.3]} />
          <meshStandardMaterial color='#334155' roughness={0.5} />
        </mesh>
        {[0.95, 2.6].map((y) => (
          <mesh key={y} position={[0, y + 0.4, 0.09]}>
            <boxGeometry args={[1.9, 1.3, 0.02]} />
            <meshStandardMaterial color='#eef2f7' roughness={0.5} />
          </mesh>
        ))}
        <mesh position={[0.95, 2.3, 0.14]}>
          <boxGeometry args={[0.08, 0.5, 0.08]} />
          <meshStandardMaterial color='#cbd5e1' metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0.3, 4.2, 0.1]}>
          <boxGeometry args={[0.7, 0.26, 0.02]} />
          <meshStandardMaterial color={EMERALD} roughness={0.5} />
        </mesh>
      </group>
      {/* plant */}
      <group position={[-2.2, FLOOR, -1.4]}>
        <mesh position={[0, 0.45, 0]} castShadow>
          <cylinderGeometry args={[0.38, 0.3, 0.9, 24]} />
          <meshStandardMaterial color='#b45309' roughness={0.8} />
        </mesh>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} position={[Math.cos(i * 1.3) * 0.2, 1.2 + (i % 2) * 0.3, Math.sin(i * 1.3) * 0.2]} castShadow>
            <icosahedronGeometry args={[0.4, 1]} />
            <meshStandardMaterial color={i % 2 ? '#6f9a7a' : '#5d8a69'} roughness={0.8} flatShading />
          </mesh>
        ))}
      </group>
    </group>
  )
}

/* ------------------------------------------------- lights, env, camera */

function Rig({ stage }: { stage: React.RefObject<number> }) {
  const { camera, gl, scene } = useThree()
  const key = useRef<THREE.DirectionalLight>(null)
  const rim = useRef<THREE.PointLight>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const look = useMemo(() => new THREE.Vector3(), [])

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = env
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      scene.environment = null
      env.dispose()
      pmrem.dispose()
    }
  }, [gl, scene])

  // camera keyframes per chapter: [x, y, z, lookX, lookY, lookZ]
  const KEYS = useMemo(
    () => [
      [4.6, 2.95, 7.0, -0.25, -0.1, 0],
      [1.4, 2.1, 9.6, -0.3, -0.1, 0],
      [-4.4, 1.7, 9.2, 0, 0.3, -0.6],
      [0.7, 10.8, 3.4, 0, -0.4, 0],
      [3.8, 2.4, 9.8, 0, 0.6, -0.8],
    ],
    [],
  )
  const cur = useRef<number[] | null>(null)

  useFrame((_, dt) => {
    const s = stage.current ?? 0
    const i = Math.min(3, Math.floor(s))
    const f = s - i
    const a = KEYS[i]
    const b = KEYS[Math.min(4, i + 1)]
    const target = a.map((v, j) => lerp(v, b[j], f))
    target[0] += pointer.current.x * 0.55
    target[1] -= pointer.current.y * 0.35
    if (!cur.current) cur.current = target
    cur.current = cur.current.map((v, j) => THREE.MathUtils.damp(v, target[j], 4, Math.min(dt, 0.05)))
    const c = cur.current
    camera.position.set(c[0], c[1], c[2])
    look.set(c[3], c[4], c[5])
    camera.lookAt(look)

    const night = w(s, 2)
    scene.environmentIntensity = lerp(0.75, 0.22, night)
    if (key.current) {
      key.current.intensity = lerp(2.4, 1.1, night)
      key.current.color.set('#fff7ec').lerp(new THREE.Color('#9db7ff'), night)
    }
    if (rim.current) rim.current.intensity = night * 40
  })

  return (
    <>
      <directionalLight
        ref={key}
        position={[-3, 10, 5]}
        intensity={2.4}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={7}
        shadow-camera-bottom={-7}
        shadow-bias={-0.0003}
        shadow-normalBias={0.02}
        shadow-radius={14}
        shadow-blurSamples={12}
      />
      <pointLight ref={rim} position={[3.5, 2.5, -3]} color={AMBER} intensity={0} distance={14} decay={1.6} />
    </>
  )
}

function Floor({ stage }: { stage: React.RefObject<number> }) {
  const mat = useRef<THREE.ShadowMaterial>(null)
  useFrame(() => {
    const s = stage.current ?? 0
    // conveyor and tote carry the box; lighten the floor shadow there
    if (mat.current) mat.current.opacity = 0.26 * (1 - 0.6 * w(s, 1)) * (1 - 0.5 * w(s, 2))
  })
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, FLOOR - 0.001, 0]} receiveShadow>
      <planeGeometry args={[40, 40]} />
      <shadowMaterial ref={mat} transparent opacity={0.26} />
    </mesh>
  )
}

/* ------------------------------------------------------------- export */

export default function ParcelStoryScene({
  stageRef,
  active,
  onReady,
}: {
  stageRef: React.RefObject<number>
  active: boolean
  onReady: () => void
}) {
  return (
    <Canvas
      shadows='variance'
      dpr={[1, 1.5]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [4.6, 2.95, 7.0], fov: 30, near: 0.1, far: 80 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.0
        onReady()
      }}>
      <Scene stage={stageRef} />
    </Canvas>
  )
}

function Scene({ stage }: { stage: React.RefObject<number> }) {
  const tex = useBoxTextures()
  return (
    <>
      <Rig stage={stage} />
      <Floor stage={stage} />
      <Parcel stage={stage} tex={tex} />
      <Conveyor stage={stage} />
      <SlaDial stage={stage} />
      <Tote stage={stage} />
      <Doorstep stage={stage} mat={tex.mat} />
    </>
  )
}
