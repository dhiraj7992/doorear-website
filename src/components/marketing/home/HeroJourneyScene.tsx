'use client'

/**
 * Three.js scene for the homepage hero (loaded lazily, client only).
 * A delivery truck carries one parcel across a small logistics "board":
 * Booked → Origin hub → Linehaul → Dest. hub → Delivered.
 * - Pointer moves the camera (parallax); scrolling tilts it toward top-down.
 * - Hovering a stop previews what Doorear does there; clicking sends the truck.
 */

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { memo, useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { arriveAt, JOURNEY_STOPS, journeyAt, LOOP } from './hero-journey'

const C = {
  blue: '#2563eb',
  blueSoft: '#6493ea',
  blueMist: '#dbe7fd',
  slate: '#0f172a',
  slate2: '#334155',
  slate3: '#94a3b8',
  line: '#e2e8f0',
  road: '#d5dde8',
  white: '#ffffff',
  amber: '#f59e0b',
  emerald: '#059669',
}

const LAST = JOURNEY_STOPS.length - 1
/** Road points (x, z) for each stop. Front row z>0 is closer to the camera. */
const STOP_XZ: [number, number][] = [
  [-4.95, 1.15],
  [-2.5, -0.95],
  [0, 1.15],
  [2.5, -0.95],
  [4.95, 1.15],
]
/** Building sits just behind its stop on the road. */
const BUILDING_OFFSET_Z = -1.05

const curve = new THREE.CatmullRomCurve3(
  STOP_XZ.map(([x, z]) => new THREE.Vector3(x, 0, z)),
  false,
  'centripetal',
)

const ROAD_SEGMENTS = 220

/** Flat ribbon along the curve (optionally vertex-coloured). */
function makeRibbon(width: number, colors?: [string, string, string]) {
  const pos: number[] = []
  const col: number[] = []
  const idx: number[] = []
  const a = new THREE.Color()
  const c0 = colors ? new THREE.Color(colors[0]) : null
  const c1 = colors ? new THREE.Color(colors[1]) : null
  const c2 = colors ? new THREE.Color(colors[2]) : null
  for (let i = 0; i <= ROAD_SEGMENTS; i++) {
    const t = i / ROAD_SEGMENTS
    const p = curve.getPoint(t)
    const tan = curve.getTangent(t)
    const nx = -tan.z
    const nz = tan.x
    const l = Math.hypot(nx, nz) || 1
    const hx = (nx / l) * (width / 2)
    const hz = (nz / l) * (width / 2)
    pos.push(p.x + hx, 0, p.z + hz, p.x - hx, 0, p.z - hz)
    if (c0 && c1 && c2) {
      if (t < 0.6) a.lerpColors(c0, c1, t / 0.6)
      else a.lerpColors(c1, c2, (t - 0.6) / 0.4)
      col.push(a.r, a.g, a.b, a.r, a.g, a.b)
    }
    if (i < ROAD_SEGMENTS) {
      const k = i * 2
      idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3)
    }
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  if (colors) g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3))
  g.setIndex(idx)
  g.computeVertexNormals()
  return g
}

/* ---------------------------------------------------------------- board */

/** Rounded slab (top face at y = 0) without pulling in a helper library. */
function makeSlab(w: number, d: number, h: number, r: number) {
  const shape = new THREE.Shape()
  const x = -w / 2
  const y = -d / 2
  shape.moveTo(x + r, y)
  shape.lineTo(x + w - r, y)
  shape.quadraticCurveTo(x + w, y, x + w, y + r)
  shape.lineTo(x + w, y + d - r)
  shape.quadraticCurveTo(x + w, y + d, x + w - r, y + d)
  shape.lineTo(x + r, y + d)
  shape.quadraticCurveTo(x, y + d, x, y + d - r)
  shape.lineTo(x, y + r)
  shape.quadraticCurveTo(x, y, x + r, y)
  const g = new THREE.ExtrudeGeometry(shape, {
    depth: h - 0.08,
    bevelEnabled: true,
    bevelSize: 0.04,
    bevelThickness: 0.04,
    bevelSegments: 2,
    curveSegments: 6,
  })
  g.rotateX(-Math.PI / 2) // extrude upward along +y
  g.translate(0, -h + 0.04, 0)
  return g
}

function Board() {
  const slab = useMemo(() => makeSlab(14.6, 7, 0.5, 0.3), [])
  const grid = useMemo(() => {
    const pts: number[] = []
    const W = 7.1
    const D = 3.25
    for (let x = -7; x <= 7.001; x += 0.5) pts.push(x, 0, -D, x, 0, D)
    for (let z = -3; z <= 3.001; z += 0.5) pts.push(-W, 0, z, W, 0, z)
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))
    return g
  }, [])

  return (
    <group>
      <mesh geometry={slab} receiveShadow>
        <meshStandardMaterial color={C.white} roughness={0.9} />
      </mesh>
      <lineSegments geometry={grid} position={[0, 0.004, 0]}>
        <lineBasicMaterial color={C.blue} transparent opacity={0.08} />
      </lineSegments>
    </group>
  )
}

function Road({ uRef }: { uRef: React.RefObject<number> }) {
  const base = useMemo(() => makeRibbon(0.62), [])
  const done = useMemo(() => makeRibbon(0.3, [C.blue, C.blueSoft, C.amber]), [])
  const dashes = useMemo(() => {
    const n = 46
    const m = new THREE.Object3D()
    return Array.from({ length: n }, (_, i) => {
      const t = (i + 0.5) / n
      const p = curve.getPointAt(t)
      const tan = curve.getTangentAt(t)
      m.position.set(p.x, 0.012, p.z)
      m.rotation.set(-Math.PI / 2, 0, Math.atan2(tan.z, tan.x) * -1)
      m.updateMatrix()
      return m.matrix.clone()
    })
  }, [])
  const dashRef = useRef<THREE.InstancedMesh>(null)
  useEffect(() => {
    const mesh = dashRef.current
    if (!mesh) return
    dashes.forEach((mat, i) => mesh.setMatrixAt(i, mat))
    mesh.instanceMatrix.needsUpdate = true
  }, [dashes])

  useFrame(() => {
    const total = done.index?.count ?? 0
    const k = Math.floor((uRef.current ?? 0) * ROAD_SEGMENTS) * 6
    done.setDrawRange(0, Math.min(total, k))
  })

  return (
    <group>
      <mesh geometry={base} position={[0, 0.006, 0]} receiveShadow>
        <meshStandardMaterial color={C.road} roughness={1} side={THREE.DoubleSide} />
      </mesh>
      <instancedMesh ref={dashRef} args={[undefined, undefined, dashes.length]}>
        <planeGeometry args={[0.16, 0.04]} />
        <meshBasicMaterial color={C.white} />
      </instancedMesh>
      <mesh geometry={done} position={[0, 0.018, 0]}>
        <meshBasicMaterial vertexColors side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

/* ------------------------------------------------------------ buildings */

function Prism({ w, h, d, color, y }: { w: number; h: number; d: number; color: string; y: number }) {
  // Gable roof: triangle (depth d, height h) extruded along x for width w.
  const geo = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(-d / 2, 0)
    shape.lineTo(d / 2, 0)
    shape.lineTo(0, h)
    shape.closePath()
    const g = new THREE.ExtrudeGeometry(shape, { depth: w, bevelEnabled: false })
    g.translate(0, 0, -w / 2)
    g.rotateY(Math.PI / 2)
    return g
  }, [w, h, d])
  return (
    <mesh geometry={geo} position={[0, y, 0]} castShadow>
      <meshStandardMaterial color={color} roughness={0.6} flatShading />
    </mesh>
  )
}

function Parcel({ s = 0.26, ...props }: { s?: number } & React.ComponentProps<'group'>) {
  return (
    <group {...props}>
      <mesh castShadow position={[0, s / 2, 0]}>
        <boxGeometry args={[s, s, s]} />
        <meshStandardMaterial color={C.amber} roughness={0.55} />
      </mesh>
      <mesh position={[0, s / 2, 0]}>
        <boxGeometry args={[s * 1.01, s * 1.01, s * 0.18]} />
        <meshStandardMaterial color='#fde7b0' roughness={0.6} />
      </mesh>
    </group>
  )
}

function Store() {
  // Manufacturer / eCom seller: shop with amber awning and parcels ready.
  return (
    <group>
      <mesh castShadow receiveShadow position={[0, 0.42, 0]}>
        <boxGeometry args={[1.2, 0.84, 0.9]} />
        <meshStandardMaterial color={C.white} roughness={0.7} />
      </mesh>
      <mesh castShadow position={[0, 0.88, 0]}>
        <boxGeometry args={[1.28, 0.1, 0.98]} />
        <meshStandardMaterial color={C.slate2} roughness={0.6} />
      </mesh>
      <mesh castShadow position={[0, 0.6, 0.52]} rotation={[0.5, 0, 0]}>
        <boxGeometry args={[1.12, 0.04, 0.3]} />
        <meshStandardMaterial color={C.amber} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.27, 0.452]}>
        <boxGeometry args={[0.5, 0.54, 0.01]} />
        <meshStandardMaterial color={C.blueMist} roughness={0.3} />
      </mesh>
      <Parcel position={[0.78, 0, 0.32]} s={0.24} />
      <Parcel position={[0.78, 0.24, 0.32]} s={0.2} rotation={[0, 0.5, 0]} />
      <Parcel position={[0.8, 0, 0.02]} s={0.22} rotation={[0, 0.3, 0]} />
    </group>
  )
}

function Warehouse({ roof, accent }: { roof: string; accent: string }) {
  return (
    <group>
      <mesh castShadow receiveShadow position={[0, 0.4, 0]}>
        <boxGeometry args={[1.6, 0.8, 1.0]} />
        <meshStandardMaterial color={C.white} roughness={0.7} />
      </mesh>
      <Prism w={1.68} h={0.42} d={1.0} color={roof} y={0.8} />
      {[-0.42, 0, 0.42].map((x) => (
        <mesh key={x} position={[x, 0.24, 0.502]}>
          <boxGeometry args={[0.3, 0.46, 0.01]} />
          <meshStandardMaterial color={C.line} roughness={0.8} />
        </mesh>
      ))}
      <mesh position={[0, 0.66, 0.503]}>
        <boxGeometry args={[1.2, 0.08, 0.01]} />
        <meshStandardMaterial color={accent} roughness={0.5} />
      </mesh>
    </group>
  )
}

function Gantry({ active }: { active: boolean }) {
  // Linehaul checkpoint with an AI beacon that flashes amber on SLA risk.
  const beacon = useRef<THREE.MeshStandardMaterial>(null)
  useFrame(({ clock }) => {
    if (!beacon.current) return
    const k = active ? 0.6 + 0.4 * Math.sin(clock.elapsedTime * 7) : 0.25
    beacon.current.emissiveIntensity = k * 1.6
    beacon.current.color.set(active ? C.amber : C.blueSoft)
    beacon.current.emissive.set(active ? C.amber : C.blueSoft)
  })
  return (
    <group>
      {[-0.6, 0.6].map((x) => (
        <mesh key={x} castShadow position={[x, 0.55, 0.95]}>
          <boxGeometry args={[0.1, 1.1, 0.1]} />
          <meshStandardMaterial color={C.slate} roughness={0.5} />
        </mesh>
      ))}
      <mesh castShadow position={[0, 1.1, 0.95]}>
        <boxGeometry args={[1.38, 0.18, 0.14]} />
        <meshStandardMaterial color={C.slate} roughness={0.5} />
      </mesh>
      <mesh position={[0, 1.1, 1.03]}>
        <boxGeometry args={[0.9, 0.09, 0.01]} />
        <meshStandardMaterial color={C.blue} emissive={C.blue} emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[0, 1.32, 0.95]}>
        <sphereGeometry args={[0.1, 16, 12]} />
        <meshStandardMaterial ref={beacon} color={C.blueSoft} emissive={C.blueSoft} />
      </mesh>
      {/* control cabin */}
      <mesh castShadow receiveShadow position={[0.05, 0.3, 0]}>
        <boxGeometry args={[0.8, 0.6, 0.6]} />
        <meshStandardMaterial color={C.white} roughness={0.7} />
      </mesh>
      <mesh castShadow position={[0.05, 0.64, 0]}>
        <boxGeometry args={[0.9, 0.08, 0.7]} />
        <meshStandardMaterial color={C.slate} roughness={0.6} />
      </mesh>
      <mesh position={[0.05, 0.38, 0.302]}>
        <boxGeometry args={[0.6, 0.2, 0.01]} />
        <meshStandardMaterial color={C.blueMist} roughness={0.3} />
      </mesh>
    </group>
  )
}

function House() {
  return (
    <group>
      <mesh castShadow receiveShadow position={[0, 0.34, 0]}>
        <boxGeometry args={[0.95, 0.68, 0.8]} />
        <meshStandardMaterial color={C.white} roughness={0.7} />
      </mesh>
      <Prism w={1.04} h={0.44} d={0.8} color={C.slate2} y={0.68} />
      <mesh position={[0.18, 0.2, 0.402]}>
        <boxGeometry args={[0.22, 0.4, 0.01]} />
        <meshStandardMaterial color={C.emerald} roughness={0.5} />
      </mesh>
      <mesh position={[-0.22, 0.42, 0.402]}>
        <boxGeometry args={[0.22, 0.18, 0.01]} />
        <meshStandardMaterial color={C.blueMist} roughness={0.3} />
      </mesh>
    </group>
  )
}

function Tree({ position, s = 1 }: { position: [number, number, number]; s?: number }) {
  return (
    <group position={position} scale={s}>
      <mesh castShadow position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.035, 0.045, 0.2, 6]} />
        <meshStandardMaterial color={C.slate3} />
      </mesh>
      <mesh castShadow position={[0, 0.42, 0]}>
        <coneGeometry args={[0.2, 0.55, 7]} />
        <meshStandardMaterial color='#b9cdf6' roughness={0.8} flatShading />
      </mesh>
    </group>
  )
}

/* ---------------------------------------------------------------- stops */

const StopNode = memo(function StopNode({
  i,
  step,
  hovered,
  onHover,
  onPick,
}: {
  i: number
  step: number
  hovered: number | null
  onHover: (i: number | null) => void
  onPick: (i: number) => void
}) {
  const [x, z] = STOP_XZ[i]
  const s = JOURNEY_STOPS[i]
  const done = i <= step
  const current = i === step
  const isHover = hovered === i
  const lift = useRef<THREE.Group>(null)
  const ring = useRef<THREE.Mesh>(null)
  const ringMat = useRef<THREE.MeshBasicMaterial>(null)

  useFrame(({ clock }, dt) => {
    const g = lift.current
    if (g) {
      const target = isHover ? 0.12 : 0
      g.position.y = THREE.MathUtils.damp(g.position.y, target, 10, dt)
    }
    if (ring.current && ringMat.current) {
      const ph = (clock.elapsedTime * 0.8) % 1
      const sc = current ? 1 + ph * 1.1 : 1
      ring.current.scale.setScalar(sc)
      ringMat.current.opacity = current ? 0.55 * (1 - ph) : 0
    }
  })

  const padColor = done ? (i === LAST ? C.emerald : C.blue) : C.white
  const building =
    s.key === 'booked' ? (
      <Store />
    ) : s.key === 'origin' ? (
      <Warehouse roof={C.blue} accent={C.amber} />
    ) : s.key === 'linehaul' ? (
      <Gantry active={current} />
    ) : s.key === 'dest' ? (
      <Warehouse roof={C.slate} accent={C.blue} />
    ) : (
      <House />
    )

  return (
    <group
      onPointerOver={(e) => {
        e.stopPropagation()
        onHover(i)
      }}
      onPointerOut={() => onHover(null)}
      onClick={(e) => {
        e.stopPropagation()
        onPick(i)
      }}>
      {/* pad on the road */}
      <mesh position={[x, 0.03, z]} receiveShadow>
        <cylinderGeometry args={[0.36, 0.36, 0.05, 32]} />
        <meshStandardMaterial color={padColor} roughness={0.5} />
      </mesh>
      <mesh position={[x, 0.058, z]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.24, 0.3, 32]} />
        <meshBasicMaterial color={done ? C.white : C.line} />
      </mesh>
      <mesh ref={ring} position={[x, 0.02, z]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.4, 0.5, 40]} />
        <meshBasicMaterial ref={ringMat} color={i === LAST ? C.emerald : C.blue} transparent opacity={0} />
      </mesh>

      <group ref={lift} position={[x, 0, z + BUILDING_OFFSET_Z]}>
        {building}
      </group>

    </group>
  )
})

/* ---------------------------------------------------------------- truck */

function Truck({ uRef, tRef }: { uRef: React.RefObject<number>; tRef: React.RefObject<number> }) {
  const g = useRef<THREE.Group>(null)
  const body = useRef<THREE.Group>(null)
  const parcel = useRef<THREE.Group>(null)
  const wheels = useRef<THREE.Group>(null)
  const prevU = useRef(0)

  useFrame((_, dt) => {
    const u = THREE.MathUtils.clamp(uRef.current ?? 0, 0, 1)
    const p = curve.getPoint(u)
    const tan = curve.getTangent(Math.min(0.999, Math.max(0.001, u)))
    const grp = g.current
    if (!grp) return
    grp.position.set(p.x, 0, p.z)
    const yaw = Math.atan2(-tan.z, tan.x)
    // shortest-arc damp for heading
    let d = yaw - grp.rotation.y
    d = Math.atan2(Math.sin(d), Math.cos(d))
    grp.rotation.y += d * Math.min(1, dt * 12)

    // pop out at loop end, pop back in at loop start
    const t = (((tRef.current ?? 0) % LOOP) + LOOP) % LOOP
    const pop = Math.min(1, t / 0.35, (LOOP - t) / 0.35)
    grp.scale.setScalar(0.74 * Math.max(0.001, pop))

    const speed = Math.abs(u - prevU.current) / Math.max(dt, 1e-3)
    prevU.current = u
    if (wheels.current) wheels.current.children.forEach((w) => (w.rotation.y -= speed * dt * 60))
    if (body.current) body.current.position.y = speed > 0.01 ? Math.sin(t * 40) * 0.008 : 0
    if (parcel.current) {
      // parcel hops while the truck is stopped (being scanned at the stop)
      const st = journeyAt(t)
      const hop = st.moving ? 0 : Math.max(0, Math.sin(t * 5.2)) * 0.22
      parcel.current.position.y = 0.86 + hop
      parcel.current.rotation.y = st.moving ? 0 : t * 1.4
    }
  })

  return (
    <group ref={g}>
      <group ref={body}>
        {/* chassis */}
        <mesh castShadow position={[0, 0.2, 0]}>
          <boxGeometry args={[1.5, 0.12, 0.62]} />
          <meshStandardMaterial color={C.slate} roughness={0.6} />
        </mesh>
        {/* cargo box */}
        <mesh castShadow position={[-0.22, 0.54, 0]}>
          <boxGeometry args={[1.02, 0.6, 0.64]} />
          <meshStandardMaterial color={C.white} roughness={0.6} />
        </mesh>
        <mesh position={[-0.22, 0.56, 0]}>
          <boxGeometry args={[1.03, 0.1, 0.65]} />
          <meshStandardMaterial color={C.blue} roughness={0.5} />
        </mesh>
        {/* cab */}
        <mesh castShadow position={[0.5, 0.46, 0]}>
          <boxGeometry args={[0.42, 0.46, 0.6]} />
          <meshStandardMaterial color={C.blue} roughness={0.45} />
        </mesh>
        <mesh position={[0.715, 0.54, 0]}>
          <boxGeometry args={[0.01, 0.2, 0.5]} />
          <meshStandardMaterial color={C.slate} roughness={0.2} metalness={0.3} />
        </mesh>
        <mesh position={[0.72, 0.3, 0.22]}>
          <boxGeometry args={[0.01, 0.06, 0.1]} />
          <meshStandardMaterial color={C.amber} emissive={C.amber} emissiveIntensity={0.8} />
        </mesh>
        <mesh position={[0.72, 0.3, -0.22]}>
          <boxGeometry args={[0.01, 0.06, 0.1]} />
          <meshStandardMaterial color={C.amber} emissive={C.amber} emissiveIntensity={0.8} />
        </mesh>
      </group>
      <group ref={wheels}>
        {[
          [0.48, 0.32],
          [0.48, -0.32],
          [-0.45, 0.32],
          [-0.45, -0.32],
        ].map(([x, z]) => (
          <mesh key={`${x}${z}`} castShadow position={[x, 0.13, z]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.13, 0.13, 0.1, 14]} />
            <meshStandardMaterial color={C.slate} roughness={0.8} />
          </mesh>
        ))}
      </group>
      <group ref={parcel} position={[-0.22, 0.86, 0]}>
        <Parcel s={0.3} position={[0, 0, 0]} />
      </group>
    </group>
  )
}

/* ------------------------------------------------------- director + rig */

const CAM = new THREE.Vector3(0, 11.8, 14.2)
const LOOK = new THREE.Vector3(0, -0.2, -1.0)

function Director({
  reduce,
  uRef,
  tRef,
  jumpRef,
  onStep,
}: {
  reduce: boolean
  uRef: React.RefObject<number>
  tRef: React.RefObject<number>
  jumpRef: React.RefObject<((i: number) => void) | null>
  onStep: (i: number) => void
}) {
  const { camera, invalidate } = useThree()
  const pointer = useRef({ x: 0, y: 0 })
  const glide = useRef<{ from: number; k: number } | null>(null)
  const lastStep = useRef(-1)

  useEffect(() => {
    if (reduce) {
      tRef.current = arriveAt(LAST) + 0.5
      invalidate()
      return
    }
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduce, tRef, invalidate])

  useEffect(() => {
    jumpRef.current = (i: number) => {
      glide.current = { from: uRef.current ?? 0, k: 0 }
      tRef.current = arriveAt(i) + 0.001
      invalidate()
    }
    return () => {
      jumpRef.current = null
    }
  }, [jumpRef, tRef, uRef, invalidate])

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05)
    if (!reduce) tRef.current = (tRef.current ?? 0) + dt
    const st = journeyAt(tRef.current ?? 0)
    let u = st.u
    if (glide.current) {
      glide.current.k = Math.min(1, glide.current.k + dt / 0.8)
      const k = glide.current.k
      const e = 1 - (1 - k) ** 3
      u = glide.current.from + (st.u - glide.current.from) * e
      if (k >= 1) glide.current = null
    }
    uRef.current = u
    if (st.step !== lastStep.current) {
      lastStep.current = st.step
      onStep(st.step)
    }

    // Camera: pointer parallax + scroll tilts toward a top-down view.
    const scroll = reduce ? 0 : Math.min(1, window.scrollY / Math.max(1, window.innerHeight))
    const tx = CAM.x + pointer.current.x * 1.4
    const ty = CAM.y - pointer.current.y * 0.7 + scroll * 4.5
    const tz = CAM.z - scroll * 4.2
    if (reduce) camera.position.set(tx, ty, tz)
    else {
      camera.position.x = THREE.MathUtils.damp(camera.position.x, tx, 3.5, dt)
      camera.position.y = THREE.MathUtils.damp(camera.position.y, ty, 3.5, dt)
      camera.position.z = THREE.MathUtils.damp(camera.position.z, tz, 3.5, dt)
    }
    camera.lookAt(LOOK)
  })
  return null
}

/* --------------------------------------------------------------- labels */

/** Anchor for each stop label: under the road for the front row, over the building for the back row. */
const LABEL_ANCHORS = STOP_XZ.map(([x, z]) =>
  z > 0 ? new THREE.Vector3(x, 0, z + 0.55) : new THREE.Vector3(x, 1.7, z + BUILDING_OFFSET_Z),
)

function LabelTracker({ labels }: { labels: React.RefObject<(HTMLDivElement | null)[]> }) {
  const { camera, size } = useThree()
  const v = useMemo(() => new THREE.Vector3(), [])
  useFrame(() => {
    LABEL_ANCHORS.forEach((anchor, i) => {
      const el = labels.current?.[i]
      if (!el) return
      v.copy(anchor).project(camera)
      const x = (v.x * 0.5 + 0.5) * size.width
      const y = (-v.y * 0.5 + 0.5) * size.height + (STOP_XZ[i][1] > 0 ? 16 : 0)
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`
      el.style.opacity = '1'
    })
  })
  return null
}

/* ---------------------------------------------------------------- scene */

export default function HeroJourneyScene({
  reduce,
  active,
  hovered,
  onHover,
  onStep,
  jumpRef,
  onReady,
}: {
  reduce: boolean
  active: boolean
  hovered: number | null
  onHover: (i: number | null) => void
  onStep: (i: number) => void
  jumpRef: React.RefObject<((i: number) => void) | null>
  onReady: () => void
}) {
  const uRef = useRef(0)
  const tRef = useRef(0)
  const [step, setStep] = useState(reduce ? LAST : 0)
  const labels = useRef<(HTMLDivElement | null)[]>([])

  return (
    <div className='relative h-full w-full'>
    <Canvas
      shadows='percentage'
      flat
      dpr={[1, 1.75]}
      frameloop={reduce ? 'demand' : active ? 'always' : 'never'}
      camera={{ position: CAM.toArray(), fov: 21, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ camera }) => {
        camera.lookAt(LOOK)
        onReady()
      }}
      onPointerMissed={() => onHover(null)}
      style={{ cursor: hovered !== null ? 'pointer' : 'default' }}>
      <hemisphereLight args={['#ffffff', '#c7d7fb', 1.1]} />
      <ambientLight intensity={0.55} />
      <directionalLight
        position={[5, 10, 6]}
        intensity={1.7}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-bias={-0.0004}
      />

      <Director
        reduce={reduce}
        uRef={uRef}
        tRef={tRef}
        jumpRef={jumpRef}
        onStep={(i) => {
          setStep(i)
          onStep(i)
        }}
      />

      <Board />
      <Road uRef={uRef} />
      {JOURNEY_STOPS.map((s, i) => (
        <StopNode key={s.key} i={i} step={step} hovered={hovered} onHover={onHover} onPick={(k) => jumpRef.current?.(k)} />
      ))}
      <Truck uRef={uRef} tRef={tRef} />
      <LabelTracker labels={labels} />

      <Tree position={[-6.6, 0, -2.6]} s={1.1} />
      <Tree position={[-6.2, 0, -2.85]} s={0.8} />
      <Tree position={[-1.2, 0, -2.7]} s={0.9} />
      <Tree position={[1.25, 0, 2.55]} s={0.95} />
      <Tree position={[4.1, 0, 2.7]} s={0.85} />
      <Tree position={[6.7, 0, -2.6]} s={1} />
      <Tree position={[-3.9, 0, 2.7]} s={0.9} />
    </Canvas>
      {JOURNEY_STOPS.map((s, i) => {
        const current = i === step
        const lit = current || hovered === i
        return (
          <div
            key={s.key}
            ref={(el) => {
              labels.current[i] = el
            }}
            style={{ opacity: 0 }}
            className={`pointer-events-none absolute left-0 top-0 whitespace-nowrap rounded-full border px-2.5 py-1 text-center shadow-sm backdrop-blur-sm transition-colors duration-300 ${
              lit
                ? i === LAST && current
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-[var(--app-primary)] bg-[var(--app-primary)] text-white'
                : 'border-[var(--app-border)] bg-white/90 text-[var(--app-foreground)]'
            }`}>
            <p className='text-[11.5px] font-semibold leading-tight'>{s.label}</p>
            <p className={`text-[9.5px] leading-tight ${lit ? 'text-white/80' : 'text-[var(--app-muted)]'}`}>{s.who}</p>
          </div>
        )
      })}
    </div>
  )
}
