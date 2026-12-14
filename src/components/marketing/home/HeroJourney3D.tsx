'use client'

import { Bot, CheckCircle2, MousePointerClick, ShieldAlert, ShieldCheck } from 'lucide-react'
import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'
import { useCallback, useEffect, useRef, useState } from 'react'
import HeroLogisticsStory from './HeroLogisticsStory'
import { JOURNEY_STOPS } from './hero-journey'

/**
 * Homepage hero stage. Server-renders the lightweight SVG story (fast LCP, no
 * layout shift). On tablets/desktops with WebGL — and without reduced motion
 * or Save-Data — it lazy-loads a Three.js scene (on first interaction) and cross-fades to the
 * interactive 3D journey card, which has exactly the same footprint.
 */

const HeroJourneyScene = dynamic(() => import('./HeroJourneyScene'), { ssr: false })

const LAST = JOURNEY_STOPS.length - 1

function canUse3D() {
  if (typeof window === 'undefined') return false
  if (!window.matchMedia('(min-width: 768px)').matches) return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  if (conn?.saveData) return false
  try {
    const c = document.createElement('canvas')
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

function JourneyCard3D({ onReady }: { onReady: () => void }) {
  const [step, setStep] = useState(0)
  const [hovered, setHovered] = useState<number | null>(null)
  const [active, setActive] = useState(true)
  const jumpRef = useRef<((i: number) => void) | null>(null)
  const rootRef = useRef<HTMLDivElement>(null)

  // Pause rendering when the hero is off-screen.
  useEffect(() => {
    const el = rootRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: '80px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const onStep = useCallback((i: number) => setStep(i), [])
  const onHover = useCallback((i: number | null) => setHovered(i), [])

  const shown = hovered ?? step
  const current = JOURNEY_STOPS[shown]
  const risk = step === 2

  return (
    <div
      ref={rootRef}
      className='relative w-full overflow-hidden rounded-[1.75rem] border border-white/80 bg-white/85 shadow-[0_40px_90px_-40px_rgba(15,23,42,0.45),0_24px_60px_-40px_rgba(37,99,235,0.55)] backdrop-blur-xl'>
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
        {risk ? (
          <span className='inline-flex shrink-0 items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-500/25'>
            <ShieldAlert className='h-3.5 w-3.5' />
            SLA risk · re-prioritised
          </span>
        ) : (
          <span className='inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-600/15'>
            <ShieldCheck className='h-3.5 w-3.5' />
            SLA on track
          </span>
        )}
      </div>

      {/* 3D stage: same box as the SVG route map (580 × 282 + 8px top pad) */}
      <div className='relative bg-[radial-gradient(ellipse_at_50%_35%,#ffffff_0%,#eef3fd_70%)] px-2 pt-2'>
        <div className='relative aspect-[580/282] w-full'>
          <div className='absolute -inset-x-2 -top-2 bottom-0'>
            <HeroJourneyScene
              reduce={false}
              active={active}
              hovered={hovered}
              onHover={onHover}
              onStep={onStep}
              jumpRef={jumpRef}
              onReady={onReady}
            />
          </div>
          <span className='pointer-events-none absolute right-1 top-1 inline-flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-semibold text-[var(--app-muted)] shadow-sm ring-1 ring-[var(--app-border)] backdrop-blur'>
            <MousePointerClick className='h-3 w-3 text-[var(--app-primary)]' />
            Hover a stop · click to send the truck
          </span>
        </div>
      </div>

      {/* what Doorear did at this stop */}
      <div className='border-t border-[var(--app-border)] bg-gradient-to-b from-white to-[var(--app-surface)] px-5 pb-5 pt-4'>
        <div className='flex items-center gap-1.5'>
          {JOURNEY_STOPS.map((s, i) => (
            <span
              key={s.key}
              onClick={() => jumpRef.current?.(i)}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className='group flex h-1.5 flex-1 cursor-pointer items-center'>
              <span className='block h-1.5 w-full overflow-hidden rounded-full bg-slate-200 transition group-hover:bg-blue-200'>
                <motion.span
                  className='block h-full rounded-full bg-gradient-to-r from-[var(--app-primary)] to-[#6493ea]'
                  initial={false}
                  animate={{ width: i <= step ? '100%' : '0%' }}
                  transition={{ duration: 0.5 }}
                />
              </span>
            </span>
          ))}
        </div>
        <div className='relative mt-4 h-[68px]'>
          <motion.div
            key={`${shown}-${hovered === null ? 'live' : 'peek'}`}
            initial={{ opacity: 0, y: 14, rotateX: -30 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className='absolute inset-0 flex items-start gap-3'>
            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white shadow-lg ${
                current.ai
                  ? 'bg-[#0f172a] shadow-slate-900/30'
                  : shown === LAST
                    ? 'bg-emerald-600 shadow-emerald-600/30'
                    : 'bg-[var(--app-primary)] shadow-blue-600/30'
              }`}>
              {current.ai ? <Bot className='h-5 w-5 text-[#93b4f5]' /> : <CheckCircle2 className='h-5 w-5' />}
            </span>
            <div className='min-w-0'>
              <p className='text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--app-primary)]'>
                Doorear · {current.tag}
                {hovered !== null ? <span className='ml-1.5 text-[var(--app-muted)]'>· {current.label}</span> : null}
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

export default function HeroJourney3D() {
  const [want3D, setWant3D] = useState(false)
  const [ready, setReady] = useState(false)
  const [settled, setSettled] = useState(false)

  useEffect(() => {
    if (!canUse3D()) return
    // Keep the first paint and hydration light: fetch the 3D chunk on the
    // visitor's first interaction (mouse move, scroll, key, touch), or after a
    // quiet period if they don't interact.
    let done = false
    const events = ['pointermove', 'pointerdown', 'wheel', 'scroll', 'keydown', 'touchstart'] as const
    const start = () => {
      if (done) return
      done = true
      cleanup()
      setWant3D(true)
    }
    const timer = window.setTimeout(start, 9000)
    const cleanup = () => {
      window.clearTimeout(timer)
      events.forEach((e) => window.removeEventListener(e, start))
    }
    events.forEach((e) => window.addEventListener(e, start, { passive: true, once: true }))
    return cleanup
  }, [])

  const onReady = useCallback(() => {
    // Give the first frames a moment to render before the cross-fade.
    window.setTimeout(() => setReady(true), 250)
    window.setTimeout(() => setSettled(true), 1100)
  }, [])

  return (
    <div className='relative'>
      {!settled ? (
        <div className={`transition-opacity duration-700 ${ready ? 'opacity-0' : 'opacity-100'}`}>
          <HeroLogisticsStory />
        </div>
      ) : null}
      {want3D ? (
        <div
          className={`transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'} ${
            settled ? 'relative' : 'absolute inset-x-0 top-0'
          }`}>
          <JourneyCard3D onReady={onReady} />
        </div>
      ) : null}
    </div>
  )
}
