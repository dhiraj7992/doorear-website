'use client'

import { LayoutGroup, motion } from 'framer-motion'
import { CheckCircle2, Sparkles } from 'lucide-react'
import { STORY_ICONS, type StoryIconKey } from './icons'
import { StatusPill, StoryShell, useStoryLoop } from './StoryShell'

const SCATTERED: { icon: StoryIconKey; from: string; into: string; x: string; y: string; r: number }[] = [
  { icon: 'sheet', from: 'Booking spreadsheets', into: 'Bookings & AWBs', x: '5%', y: '6%', r: -5 },
  { icon: 'chat', from: 'WhatsApp hub groups', into: 'Hub ops & manifests', x: '14%', y: '24%', r: 4 },
  { icon: 'doc', from: 'Paper registers', into: 'Delivery runs & POD', x: '3%', y: '43%', r: 3 },
  { icon: 'receipt', from: 'Separate billing tool', into: 'GST-aware accounts', x: '18%', y: '61%', r: -4 },
  { icon: 'analytics', from: 'Overnight MIS exports', into: 'Live MIS & analytics', x: '6%', y: '79%', r: -2 },
]

/**
 * About hero: the scattered tools courier teams juggle today get pulled, one
 * by one, into a single Doorear workspace. That is why Doorear exists.
 */
export default function UnifyStory() {
  const n = SCATTERED.length
  const { ref, step, cycle, reduce } = useStoryLoop(n + 1, 1700, 2200)
  const absorbed = step // 0..n

  return (
    <div ref={ref}>
      <StoryShell
        title='Why Doorear exists'
        badge='Before → after'
        status={
          <StatusPill tone={absorbed >= n ? 'emerald' : 'amber'}>
            {absorbed >= n ? 'One system' : `${n - absorbed} disconnected tools`}
          </StatusPill>
        }>
        <LayoutGroup id={`unify-${cycle}`}>
          <div className='grid min-h-[300px] gap-3 p-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]'>
            {/* today: scattered */}
            <div className='relative min-h-[200px] rounded-2xl border border-dashed border-slate-300 bg-slate-50/70'>
              <span className='absolute bottom-2 right-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400'>
                Today
              </span>
              {SCATTERED.map((s, i) => {
                if (i < absorbed) return null
                const Icon = STORY_ICONS[s.icon]
                return (
                  <motion.div
                    key={s.from}
                    layoutId={reduce ? undefined : `tool-${i}`}
                    className='studio-float-b absolute flex items-center whitespace-nowrap gap-1.5 rounded-xl border border-amber-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-600 shadow-sm'
                    style={{ left: s.x, top: s.y, rotate: s.r, animationDelay: `${-i * 1.3}s` }}>
                    <Icon className='h-3.5 w-3.5 shrink-0 text-amber-600' />
                    <span className='truncate'>{s.from}</span>
                  </motion.div>
                )
              })}
              {absorbed >= n ? (
                <motion.p
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className='absolute inset-0 flex items-center justify-center px-6 text-center text-xs font-semibold text-slate-400'>
                  No more copy-paste between tools
                </motion.p>
              ) : null}
            </div>

            {/* doorear: unified */}
            <div className='rounded-2xl bg-gradient-to-br from-[#0f172a] to-[#1e293b] p-3.5 shadow-[0_20px_40px_-18px_rgba(15,23,42,0.75)] ring-1 ring-white/10'>
              <p className='flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#93b4f5]'>
                <Sparkles className='h-3.5 w-3.5 text-amber-400' />
                Doorear workspace
              </p>
              <ul className='mt-3 space-y-1.5'>
                {SCATTERED.map((s, i) => {
                  if (i >= absorbed) return null
                  return (
                    <motion.li
                      key={s.into}
                      layoutId={reduce ? undefined : `tool-${i}`}
                      transition={{ type: 'spring', stiffness: 140, damping: 20 }}
                      className='flex items-center gap-2 rounded-xl bg-white/[0.07] px-2.5 py-2 text-[11.5px] font-semibold text-white ring-1 ring-white/10'>
                      <CheckCircle2 className='h-3.5 w-3.5 shrink-0 text-emerald-400' />
                      <span className='truncate'>{s.into}</span>
                    </motion.li>
                  )
                })}
              </ul>
              {absorbed === 0 ? (
                <p className='mt-6 text-center text-[11px] text-slate-400'>Branches, hubs and finance on one data model…</p>
              ) : null}
            </div>
          </div>
        </LayoutGroup>
      </StoryShell>
    </div>
  )
}
