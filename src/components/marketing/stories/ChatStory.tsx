'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { CalendarCheck, MessageCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
import { StatusPill, StoryShell, useStoryLoop } from './StoryShell'

export type ChatLine = { from: 'you' | 'doorear'; text: string }

/**
 * A short conversation that plays line by line. Doorear's replies show a
 * typing indicator first. Ends on an outcome card (e.g. a booked demo).
 */
export default function ChatStory({
  title,
  badge,
  lines,
  outcome,
  statusLabel = 'Sales & onboarding',
}: {
  title: string
  badge?: string
  lines: ChatLine[]
  outcome: { label: string; detail: string }
  statusLabel?: string
}) {
  const total = lines.length + 1
  const { ref, step, cycle, reduce } = useStoryLoop(total, 2100, 1800)
  const shown = lines.slice(0, Math.min(step + 1, lines.length))
  const done = step >= lines.length

  return (
    <div ref={ref}>
      <StoryShell
        title={title}
        badge={badge}
        status={
          <StatusPill>
            <MessageCircle className='h-3.5 w-3.5' />
            {statusLabel}
          </StatusPill>
        }>
        <div className='flex h-[340px] flex-col justify-end gap-2.5 overflow-hidden p-5'>
          <AnimatePresence initial={false} mode='popLayout'>
            {shown.map((l, i) => (
              <motion.div
                key={`${cycle}-${i}`}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className={`flex ${l.from === 'you' ? 'justify-end' : 'justify-start'}`}>
                {l.from === 'doorear' ? (
                  <span className='mr-2 mt-auto flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--app-primary)] text-[11px] font-bold text-white'>
                    D
                  </span>
                ) : null}
                <Bubble line={l} animateTyping={!reduce && i === shown.length - 1} />
              </motion.div>
            ))}
            {done ? (
              <motion.div
                key={`${cycle}-outcome`}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 20, rotateX: -25 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className='mt-1 flex items-center gap-3 rounded-2xl border border-emerald-600/20 bg-emerald-50/90 p-3.5'>
                <span className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/30'>
                  <CalendarCheck className='h-5 w-5' />
                </span>
                <div className='min-w-0'>
                  <p className='text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700'>
                    {outcome.label}
                  </p>
                  <p className='mt-0.5 text-sm font-semibold text-[var(--app-foreground)]'>{outcome.detail}</p>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </StoryShell>
    </div>
  )
}

function Bubble({ line, animateTyping }: { line: ChatLine; animateTyping: boolean }) {
  const [typing, setTyping] = useState(animateTyping && line.from === 'doorear')
  useEffect(() => {
    if (!typing) return
    const t = setTimeout(() => setTyping(false), 800)
    return () => clearTimeout(t)
  }, [typing])

  const base =
    line.from === 'you'
      ? 'rounded-2xl rounded-br-md bg-[var(--app-primary)] text-white shadow-[0_12px_24px_-14px_rgba(37,99,235,0.8)]'
      : 'rounded-2xl rounded-bl-md border border-[var(--app-border)] bg-white text-[var(--app-foreground)] shadow-sm'

  return (
    <div className={`max-w-[82%] px-3.5 py-2.5 text-[13px] font-medium leading-snug ${base}`}>
      {typing ? (
        <span className='flex h-4 items-center gap-1'>
          {[0, 1, 2].map((d) => (
            <motion.span
              key={d}
              className='h-1.5 w-1.5 rounded-full bg-slate-400'
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: d * 0.12 }}
            />
          ))}
        </span>
      ) : (
        line.text
      )}
    </div>
  )
}
