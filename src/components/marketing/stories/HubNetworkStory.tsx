'use client'

import { animate, motion, useMotionValue, useTransform } from 'framer-motion'
import { Network, Warehouse } from 'lucide-react'
import { useEffect, useMemo } from 'react'
import { StatusPill, StoryProgress, StoryShell, useStoryLoop } from './StoryShell'

/** Approximate lat/lon for the cities Doorear has location pages for. */
const CITIES: Record<string, { name: string; code: string; lat: number; lon: number; side: 'l' | 'r'; dy?: number }> = {
  delhi: { name: 'Delhi', code: 'DEL', lat: 28.6, lon: 77.2, side: 'r' },
  jaipur: { name: 'Jaipur', code: 'JAI', lat: 26.9, lon: 75.8, side: 'l' },
  ahmedabad: { name: 'Ahmedabad', code: 'AMD', lat: 23.0, lon: 72.6, side: 'l' },
  indore: { name: 'Indore', code: 'IDR', lat: 22.7, lon: 75.9, side: 'r' },
  kolkata: { name: 'Kolkata', code: 'CCU', lat: 22.6, lon: 88.4, side: 'r' },
  mumbai: { name: 'Mumbai', code: 'BOM', lat: 19.1, lon: 72.9, side: 'l' },
  pune: { name: 'Pune', code: 'PNQ', lat: 18.5, lon: 73.9, side: 'r', dy: 8 },
  hyderabad: { name: 'Hyderabad', code: 'HYD', lat: 17.4, lon: 78.5, side: 'r' },
  bangalore: { name: 'Bangalore', code: 'BLR', lat: 12.97, lon: 77.6, side: 'l' },
  chennai: { name: 'Chennai', code: 'MAA', lat: 13.1, lon: 80.3, side: 'r' },
  kochi: { name: 'Kochi', code: 'COK', lat: 9.9, lon: 76.3, side: 'l' },
}

const W = 320
const H = 330
const project = (lat: number, lon: number) => ({
  x: 20 + ((lon - 67) / (91.5 - 67)) * (W - 40),
  y: 18 + ((30 - lat) / (30 - 8.5)) * (H - 36),
})

const DEFAULT_LANES: [string, string][] = [
  ['delhi', 'mumbai'],
  ['mumbai', 'bangalore'],
  ['bangalore', 'kolkata'],
  ['kolkata', 'delhi'],
  ['ahmedabad', 'hyderabad'],
]

const EVENTS = [
  'Manifest dispatched on linehaul',
  'Inward scanned at destination hub',
  'Bags reconciled, no short receipts',
  'Rider assigned for out-for-delivery',
  'POD synced to MIS',
]

function curve(a: { x: number; y: number }, b: { x: number; y: number }) {
  const mx = (a.x + b.x) / 2
  const my = (a.y + b.y) / 2
  const dx = b.x - a.x
  const dy = b.y - a.y
  const len = Math.hypot(dx, dy) || 1
  // bend the lane sideways for an arc
  const c = { x: mx - (dy / len) * len * 0.22, y: my + (dx / len) * len * 0.22 }
  return { c, d: `M${a.x} ${a.y} Q ${c.x} ${c.y} ${b.x} ${b.y}` }
}

export default function HubNetworkStory({ focus }: { focus?: string }) {
  const lanes = useMemo<[string, string][]>(() => {
    if (!focus || !CITIES[focus]) return DEFAULT_LANES
    const others = ['delhi', 'mumbai', 'bangalore', 'kolkata', 'hyderabad', 'chennai', 'ahmedabad'].filter(
      (c) => c !== focus
    )
    return others.slice(0, 5).map((o, i) => (i % 2 === 0 ? [focus, o] : [o, focus]) as [string, string])
  }, [focus])

  const { ref, step, cycle, reduce } = useStoryLoop(lanes.length, 2400)
  const [from, to] = lanes[step]
  const A = project(CITIES[from].lat, CITIES[from].lon)
  const B = project(CITIES[to].lat, CITIES[to].lon)
  const { c, d } = curve(A, B)

  const t = useMotionValue(reduce ? 1 : 0)
  const px = useTransform(t, (v) => (1 - v) ** 2 * A.x + 2 * (1 - v) * v * c.x + v ** 2 * B.x)
  const py = useTransform(t, (v) => (1 - v) ** 2 * A.y + 2 * (1 - v) * v * c.y + v ** 2 * B.y)

  useEffect(() => {
    if (reduce) {
      t.set(1)
      return
    }
    t.set(0)
    const ctl = animate(t, 1, { duration: 1.6, ease: [0.65, 0, 0.35, 1], delay: 0.2 })
    return () => ctl.stop()
  }, [step, cycle, reduce, t])

  const focusCity = focus ? CITIES[focus] : undefined

  return (
    <div ref={ref}>
      <StoryShell
        title={focusCity ? `${focusCity.name} hub network` : 'India hub network'}
        badge={focusCity ? focusCity.code : `${Object.keys(CITIES).length} cities`}
        status={
          <StatusPill>
            <Network className='h-3.5 w-3.5' />
            Branch-aware
          </StatusPill>
        }
        footer={
          <>
            <StoryProgress count={lanes.length} step={step} />
            <motion.div
              key={`${cycle}-${step}`}
              initial={reduce ? false : { opacity: 0, y: 12, rotateX: -30 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className='mt-4 flex min-h-[56px] items-start gap-3'>
              <span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--app-primary)] text-white shadow-lg shadow-blue-600/30'>
                <Warehouse className='h-5 w-5' />
              </span>
              <div className='min-w-0'>
                <p className='text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--app-primary)]'>
                  {CITIES[from].code} → {CITIES[to].code} · Lane update
                </p>
                <p className='mt-1 text-sm font-semibold leading-snug text-[var(--app-foreground)] sm:text-[15px]'>
                  {EVENTS[step % EVENTS.length]} — {CITIES[from].name} to {CITIES[to].name}.
                </p>
              </div>
            </motion.div>
          </>
        }>
        <div className='grid items-center gap-3 p-4 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,0.8fr)]'>
          <svg viewBox={`0 0 ${W} ${H}`} className='mx-auto block h-auto w-full max-w-[330px] overflow-visible'>
            <defs>
              <linearGradient id='lane-grad' x1='0' x2='1'>
                <stop offset='0%' stopColor='#2563eb' />
                <stop offset='100%' stopColor='#f59e0b' />
              </linearGradient>
              <radialGradient id='hub-glow'>
                <stop offset='0%' stopColor='rgba(37,99,235,0.35)' />
                <stop offset='100%' stopColor='rgba(37,99,235,0)' />
              </radialGradient>
            </defs>
            {/* faint mesh of all lanes */}
            {lanes.map(([f, tt]) => {
              const a = project(CITIES[f].lat, CITIES[f].lon)
              const b = project(CITIES[tt].lat, CITIES[tt].lon)
              return (
                <path
                  key={`${f}-${tt}`}
                  d={curve(a, b).d}
                  fill='none'
                  stroke='#cbd5e1'
                  strokeWidth='1.5'
                  strokeDasharray='2 7'
                  strokeLinecap='round'
                  className='studio-route-dash'
                />
              )
            })}
            {/* active lane */}
            <motion.path
              key={`lane-${cycle}-${step}`}
              d={d}
              fill='none'
              stroke='url(#lane-grad)'
              strokeWidth='3.5'
              strokeLinecap='round'
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1], delay: 0.2 }}
            />
            {Object.entries(CITIES).map(([slug, city]) => {
              const p = project(city.lat, city.lon)
              const active = slug === from || slug === to
              const isFocus = slug === focus
              return (
                <g key={slug} transform={`translate(${p.x} ${p.y})`}>
                  {active || isFocus ? <circle r='22' fill='url(#hub-glow)' /> : null}
                  <circle
                    r={isFocus ? 8 : active ? 7 : 4.5}
                    fill={isFocus ? '#f59e0b' : active ? '#2563eb' : '#ffffff'}
                    stroke={active || isFocus ? '#ffffff' : '#94a3b8'}
                    strokeWidth='2'
                    style={{ transition: 'all 0.4s ease' }}
                  />
                  <text
                    x={city.side === 'l' ? -11 : 11}
                    y={4 + (city.dy ?? 0)}
                    textAnchor={city.side === 'l' ? 'end' : 'start'}
                    className={`text-[12px] font-semibold ${active || isFocus ? 'fill-[var(--app-foreground)]' : 'fill-slate-400'}`}>
                    {city.name}
                  </text>
                </g>
              )
            })}
            {!reduce ? (
              <motion.g style={{ x: px, y: py }}>
                <circle r='10' fill='#f59e0b' opacity='0.25' />
                <rect x='-6' y='-6' width='12' height='12' rx='3' fill='#f59e0b' stroke='#fff' strokeWidth='2' />
              </motion.g>
            ) : null}
          </svg>

          {/* lane board */}
          <ul className='space-y-2'>
            {lanes.map(([f, tt], i) => {
              const active = i === step
              const done = i < step
              return (
                <li
                  key={`${f}-${tt}`}
                  className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-all duration-300 ${
                    active
                      ? 'translate-x-1 border-[var(--app-primary)]/40 bg-white text-[var(--app-foreground)] shadow-[0_10px_24px_-14px_rgba(37,99,235,0.6)]'
                      : 'border-[var(--app-border)] bg-white/60 text-[var(--app-muted)]'
                  }`}>
                  <span className='font-mono'>
                    {CITIES[f].code} → {CITIES[tt].code}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] ${
                      active
                        ? 'bg-blue-50 text-[var(--app-primary)]'
                        : done || reduce
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-slate-100 text-slate-500'
                    }`}>
                    {active && !reduce ? 'In transit' : done || reduce ? 'Delivered' : 'Queued'}
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      </StoryShell>
    </div>
  )
}
