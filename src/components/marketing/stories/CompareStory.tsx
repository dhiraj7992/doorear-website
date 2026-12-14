'use client'

import { motion } from 'framer-motion'
import { Scale } from 'lucide-react'
import { StatusPill, StoryProgress, StoryShell, useStoryLoop } from './StoryShell'

/** Compare hero: walks the comparison table one aspect at a time, side by side. */
export default function CompareStory({
  left,
  right,
  rows,
}: {
  left: string
  right: string
  rows: { aspect: string; los: string; tms: string }[]
}) {
  const list = rows.slice(0, 5)
  const { ref, step, cycle, reduce } = useStoryLoop(list.length, 2600)
  const row = list[step]

  return (
    <div ref={ref}>
      <StoryShell
        title='Side-by-side'
        badge={`${rows.length} aspects`}
        status={
          <StatusPill tone='blue'>
            <Scale className='h-3.5 w-3.5' />
            Fair comparison
          </StatusPill>
        }
        footer={<StoryProgress count={list.length} step={step} />}>
        <div className='p-5'>
          <ul className='flex flex-wrap gap-1.5'>
            {list.map((r, i) => (
              <li
                key={r.aspect}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors duration-300 ${
                  i === step
                    ? 'bg-[var(--app-primary)] text-white shadow-[0_8px_18px_-8px_rgba(37,99,235,0.8)]'
                    : 'bg-white text-[var(--app-muted)] ring-1 ring-[var(--app-border)]'
                }`}>
                {r.aspect}
              </li>
            ))}
          </ul>
          <div className='mt-4 grid min-h-[130px] grid-cols-2 gap-3 [perspective:900px]'>
            {[
              { label: left, text: row.los, primary: true },
              { label: right, text: row.tms, primary: false },
            ].map((col, i) => (
              <motion.div
                key={`${cycle}-${step}-${i}`}
                initial={reduce ? false : { opacity: 0, rotateY: i === 0 ? -20 : 20, y: 10 }}
                animate={{ opacity: 1, rotateY: 0, y: 0 }}
                transition={{ duration: 0.5, delay: reduce ? 0 : i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col rounded-2xl p-4 ${
                  col.primary
                    ? 'bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-white shadow-[0_20px_40px_-18px_rgba(15,23,42,0.75)]'
                    : 'border border-[var(--app-border)] bg-white text-[var(--app-foreground)]'
                }`}>
                <p
                  className={`text-[10px] font-bold uppercase tracking-[0.14em] ${
                    col.primary ? 'text-[#93b4f5]' : 'text-[var(--app-muted)]'
                  }`}>
                  {col.label}
                </p>
                <p className={`mt-2 line-clamp-5 text-[13px] font-medium leading-snug ${col.primary ? 'text-white/90' : 'text-[var(--app-muted)]'}`}>
                  {col.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </StoryShell>
    </div>
  )
}
