'use client'

import { useSafeReducedMotion } from '@/lib/use-safe-reduced-motion'
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
} from 'framer-motion'
import {
  Bot,
  Building2,
  CheckCircle2,
  Home,
  Package,
  ShieldCheck,
  Truck,
  Warehouse,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

/**
 * Hero story: one shipment travels booking → origin hub → linehaul →
 * destination hub → delivery, and at every stop Doorear shows what it did.
 * Decorative (aria-hidden by the parent); the same flow is described in text
 * in the "From booking intent to proof of delivery" section.
 */

const STOPS = [
  {
    icon: Package,
    label: 'Booked',
    who: 'Manufacturer / eCom',
    x: 56,
    y: 214,
    action: 'PIN 110001 is serviceable. AWB 29499 created.',
    tag: 'Booking & PIN check',
  },
  {
    icon: Warehouse,
    label: 'Origin hub',
    who: 'Courier / 3PL',
    x: 168,
    y: 92,
    action: 'Bagged in B-12 and added to manifest M-208.',
    tag: 'Bags & manifests',
  },
  {
    icon: Truck,
    label: 'Linehaul',
    who: 'Transporter',
    x: 290,
    y: 196,
    action: 'SLA risk on DEL → BOM flagged. Inward scan prioritised.',
    tag: 'AI risk signal',
    ai: true,
  },
  {
    icon: Building2,
    label: 'Dest. hub',
    who: 'Branch team',
    x: 412,
    y: 84,
    action: 'Inward scanned. Rider assigned for out-for-delivery.',
    tag: 'Hub ops & OFD',
  },
  {
    icon: Home,
    label: 'Delivered',
    who: 'Customer',
    x: 524,
    y: 196,
    action: 'POD captured. GST invoice and MIS updated.',
    tag: 'POD, billing & MIS',
  },
] as const

const PATH =
  'M56 214 C 96 150, 118 92, 168 92 S 244 196, 290 196 S 366 84, 412 84 S 490 196, 524 196'

const TRAVEL = 1.7
const DWELL = 1.5

export default function HeroLogisticsStory() {
  const reduce = useSafeReducedMotion()
  const pathRef = useRef<SVGPathElement>(null)
  const [stopAt, setStopAt] = useState<number[]>([0, 0.25, 0.5, 0.75, 1])
  const [step, setStep] = useState(reduce ? STOPS.length - 1 : 0)
  const [cycle, setCycle] = useState(0)
  const progress = useMotionValue(0)
  const tx = useMotionValue<number>(STOPS[0].x)
  const ty = useMotionValue<number>(STOPS[0].y)
  const drawn = useMotionValue(0)

  // Find where each stop sits along the path, so the parcel halts on the node.
  useEffect(() => {
    const p = pathRef.current
    if (!p) return
    const L = p.getTotalLength()
    const fr = STOPS.map((s) => {
      let best = 0
      let bestD = Infinity
      for (let l = 0; l <= L; l += 2) {
        const pt = p.getPointAtLength(l)
        const d = (pt.x - s.x) ** 2 + (pt.y - s.y) ** 2
        if (d < bestD) {
          bestD = d
          best = l
        }
      }
      return best / L
    })
    setStopAt(fr)
  }, [])

  useMotionValueEvent(progress, 'change', (v) => {
    const p = pathRef.current
    if (!p) return
    const pt = p.getPointAtLength(v * p.getTotalLength())
    tx.set(pt.x)
    ty.set(pt.y)
    drawn.set(v)
  })

  // Drive the story: travel to the next stop, dwell, repeat, then loop.
  useEffect(() => {
    if (reduce) {
      progress.set(1)
      setStep(STOPS.length - 1)
      return
    }
    let cancelled = false
    let timer: ReturnType<typeof setTimeout>
    const run = async () => {
      progress.set(0)
      setStep(0)
      await new Promise((r) => (timer = setTimeout(r, DWELL * 1000)))
      for (let i = 1; i < STOPS.length && !cancelled; i++) {
        await animate(progress, stopAt[i], { duration: TRAVEL, ease: [0.65, 0, 0.35, 1] })
        if (cancelled) return
        setStep(i)
        await new Promise((r) => (timer = setTimeout(r, DWELL * 1000)))
      }
      if (cancelled) return
      await new Promise((r) => (timer = setTimeout(r, 1200)))
      if (!cancelled) setCycle((c) => c + 1)
    }
    run()
    return () => {
      cancelled = true
      clearTimeout(timer)
      progress.stop()
    }
  }, [cycle, reduce, stopAt, progress])

  const current = STOPS[step]

  return (
    <div className='relative w-full overflow-hidden rounded-[1.75rem] border border-white/80 bg-white/85 shadow-[0_40px_90px_-40px_rgba(15,23,42,0.45),0_24px_60px_-40px_rgba(37,99,235,0.55)] backdrop-blur-xl'>
      {/* header */}
      <div className='flex items-center justify-between gap-3 border-b border-[var(--app-border)] px-5 py-3.5'>
        <div className='flex min-w-0 items-center gap-2.5'>
          <span className='relative flex h-2.5 w-2.5 shrink-0'>
            <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden' />
            <span className='relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500' />
          </span>
          <p className='truncate text-sm font-semibold text-[var(--app-foreground)]'>Live shipment journey</p>
          <span className='hidden rounded-md bg-[var(--app-surface)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--app-primary)] sm:inline'>
            AWB 29499
          </span>
        </div>
        <span className='inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-600/15'>
          <ShieldCheck className='h-3.5 w-3.5' />
          SLA on track
        </span>
      </div>

      {/* route map */}
      <div className='relative bg-[linear-gradient(to_right,rgba(37,99,235,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(37,99,235,0.06)_1px,transparent_1px)] bg-[size:28px_28px] px-2 pt-2'>
        <svg viewBox='0 0 580 282' className='block h-auto w-full overflow-visible'>
          <defs>
            <linearGradient id='route-grad' x1='0' x2='1' y1='0' y2='0'>
              <stop offset='0%' stopColor='#2563eb' />
              <stop offset='60%' stopColor='#6493ea' />
              <stop offset='100%' stopColor='#f59e0b' />
            </linearGradient>
          </defs>
          {/* base route */}
          <path d={PATH} fill='none' stroke='#e2e8f0' strokeWidth='6' strokeLinecap='round' />
          <path
            d={PATH}
            fill='none'
            stroke='#cbd5e1'
            strokeWidth='2'
            strokeDasharray='2 10'
            strokeLinecap='round'
            className='studio-route-dash'
          />
          {/* travelled route */}
          <motion.path
            ref={pathRef}
            d={PATH}
            fill='none'
            stroke='url(#route-grad)'
            strokeWidth='6'
            strokeLinecap='round'
            style={{ pathLength: drawn }}
          />

          {STOPS.map((s, i) => {
            const done = i <= step
            const Icon = s.icon
            const below = i % 2 === 0
            return (
              <g key={s.label} transform={`translate(${s.x} ${s.y})`}>
                {i === step && !reduce ? (
                  <motion.circle
                    r='26'
                    fill={i === STOPS.length - 1 ? 'rgba(16,185,129,0.18)' : 'rgba(37,99,235,0.16)'}
                    initial={{ scale: 0.6, opacity: 0.9 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    transition={{ duration: 1.4, repeat: Infinity }}
                  />
                ) : null}
                <motion.circle
                  r='20'
                  animate={{
                    fill: done ? (i === STOPS.length - 1 ? '#059669' : '#2563eb') : '#ffffff',
                    stroke: done ? 'rgba(255,255,255,0.9)' : '#cbd5e1',
                  }}
                  strokeWidth='3'
                  transition={{ duration: 0.4 }}
                  style={{ filter: done ? 'drop-shadow(0 8px 14px rgba(37,99,235,0.35))' : undefined }}
                />
                <foreignObject x='-10' y='-10' width='20' height='20'>
                  <Icon
                    className={`h-5 w-5 transition-colors duration-300 ${done ? 'text-white' : 'text-slate-400'}`}
                    strokeWidth={2}
                  />
                </foreignObject>
                <text
                  y={below ? 42 : -32}
                  textAnchor='middle'
                  className='fill-[var(--app-foreground)] text-[13px] font-semibold'>
                  {s.label}
                </text>
                <text
                  y={below ? 58 : -48}
                  textAnchor='middle'
                  className='fill-[var(--app-muted)] text-[11px]'>
                  {s.who}
                </text>
              </g>
            )
          })}

          {/* parcel */}
          {!reduce ? (
            <motion.g style={{ x: tx, y: ty }}>
              <circle r='13' fill='#f59e0b' opacity='0.25' />
              <rect x='-8' y='-8' width='16' height='16' rx='4' fill='#f59e0b' stroke='#fff' strokeWidth='2' />
              <path d='M-8 -2 H8 M0 -8 V8' stroke='#fff' strokeWidth='1.5' opacity='0.8' />
            </motion.g>
          ) : null}
        </svg>
      </div>

      {/* what Doorear did at this stop */}
      <div className='border-t border-[var(--app-border)] bg-gradient-to-b from-white to-[var(--app-surface)] px-5 pb-5 pt-4'>
        <div className='flex items-center gap-1.5'>
          {STOPS.map((s, i) => (
            <span key={s.label} className='h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200'>
              <motion.span
                className='block h-full rounded-full bg-gradient-to-r from-[var(--app-primary)] to-[#6493ea]'
                initial={false}
                animate={{ width: i <= step ? '100%' : '0%' }}
                transition={{ duration: 0.5 }}
              />
            </span>
          ))}
        </div>
        <div className='relative mt-4 h-[68px]'>
            <motion.div
              key={`${cycle}-${step}`}
              initial={reduce ? false : { opacity: 0, y: 14, rotateX: -30 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className='absolute inset-0 flex items-start gap-3'>
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white shadow-lg ${
                  'ai' in current && current.ai
                    ? 'bg-[#0f172a] shadow-slate-900/30'
                    : step === STOPS.length - 1
                      ? 'bg-emerald-600 shadow-emerald-600/30'
                      : 'bg-[var(--app-primary)] shadow-blue-600/30'
                }`}>
                {'ai' in current && current.ai ? (
                  <Bot className='h-5 w-5 text-[#93b4f5]' />
                ) : (
                  <CheckCircle2 className='h-5 w-5' />
                )}
              </span>
              <div className='min-w-0'>
                <p className='text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--app-primary)]'>
                  Doorear · {current.tag}
                </p>
                <p className='mt-1 text-sm font-semibold leading-snug text-[var(--app-foreground)] sm:text-[15px]'>
                  {current.action}
                </p>
              </div>
            </motion.div>
        </div>
      </div>
    </div>
  )
}
