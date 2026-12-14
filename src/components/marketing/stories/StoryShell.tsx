'use client'

import { useSafeReducedMotion } from '@/lib/use-safe-reduced-motion'
import { useInView } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

/**
 * Steps through `count` story beats, dwelling `dwellMs` on each, then loops.
 * Pauses while off-screen. With reduced motion it rests on the last beat.
 */
export function useStoryLoop(count: number, dwellMs = 2200, pauseMs = 1200) {
  const reduce = useSafeReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '0px 0px -10% 0px' })
  const [step, setStep] = useState(0)
  const [cycle, setCycle] = useState(0)

  useEffect(() => {
    if (reduce || !inView) return
    const last = step >= count - 1
    const t = setTimeout(
      () => {
        if (last) {
          setStep(0)
          setCycle((c) => c + 1)
        } else setStep((s) => s + 1)
      },
      last ? dwellMs + pauseMs : dwellMs
    )
    return () => clearTimeout(t)
  }, [step, count, dwellMs, pauseMs, reduce, inView])

  return { ref, step: reduce ? count - 1 : step, cycle, reduce: Boolean(reduce) }
}

/** Glass panel that every page hero story sits in, matching the homepage journey card. */
export function StoryShell({
  title,
  badge,
  status,
  children,
  footer,
  className,
}: {
  title: string
  badge?: string
  status?: ReactNode
  children: ReactNode
  footer?: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'relative w-full overflow-hidden rounded-[1.75rem] border border-white/80 bg-white/85 shadow-[0_40px_90px_-40px_rgba(15,23,42,0.45),0_24px_60px_-40px_rgba(37,99,235,0.55)] backdrop-blur-xl',
        className
      )}>
      <div className='flex items-center justify-between gap-3 border-b border-[var(--app-border)] px-5 py-3.5'>
        <div className='flex min-w-0 items-center gap-2.5'>
          <span className='relative flex h-2.5 w-2.5 shrink-0'>
            <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden' />
            <span className='relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500' />
          </span>
          <p className='truncate text-sm font-semibold text-[var(--app-foreground)]'>{title}</p>
          {badge ? (
            <span className='hidden shrink-0 rounded-md bg-[var(--app-surface)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--app-primary)] sm:inline'>
              {badge}
            </span>
          ) : null}
        </div>
        {status ? <div className='hidden shrink-0 sm:block'>{status}</div> : null}
      </div>
      <div className='relative bg-[linear-gradient(to_right,rgba(37,99,235,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(37,99,235,0.06)_1px,transparent_1px)] bg-[size:28px_28px]'>
        {children}
      </div>
      {footer ? (
        <div className='border-t border-[var(--app-border)] bg-gradient-to-b from-white to-[var(--app-surface)] px-5 pb-5 pt-4'>
          {footer}
        </div>
      ) : null}
    </div>
  )
}

/** Segmented progress bar for story beats. */
export function StoryProgress({ count, step }: { count: number; step: number }) {
  return (
    <div className='flex items-center gap-1.5'>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className='h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200'>
          <span
            className='block h-full rounded-full bg-gradient-to-r from-[var(--app-primary)] to-[#6493ea] transition-[width] duration-500'
            style={{ width: i <= step ? '100%' : '0%' }}
          />
        </span>
      ))}
    </div>
  )
}

export function StatusPill({
  children,
  tone = 'emerald',
}: {
  children: ReactNode
  tone?: 'emerald' | 'blue' | 'amber'
}) {
  const tones = {
    emerald: 'bg-emerald-50 text-emerald-700 ring-emerald-600/15',
    blue: 'bg-blue-50 text-[var(--app-primary)] ring-blue-600/15',
    amber: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  }
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1',
        tones[tone]
      )}>
      {children}
    </span>
  )
}
