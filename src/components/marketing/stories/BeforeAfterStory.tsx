'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, CheckCircle2, Sparkles } from 'lucide-react'
import { STORY_ICONS, type StoryIconKey } from './icons'
import { StatusPill, StoryProgress, StoryShell, useStoryLoop } from './StoryShell'

/**
 * Each row starts as today's pain point and flips, in turn, to what changes
 * on Doorear. Uses the page's own pain points and benefits, so it is specific
 * to every module, solution and guide.
 */
export default function BeforeAfterStory({
  title,
  badge,
  icon = 'package',
  pains,
  fixes,
}: {
  title: string
  badge?: string
  icon?: StoryIconKey
  pains: string[]
  fixes: string[]
}) {
  const n = Math.min(4, pains.length, fixes.length)
  const rows = Array.from({ length: n }, (_, i) => ({ pain: pains[i], fix: fixes[i] }))
  // step 0 = all "before"; steps 1..n flip one row each
  const { ref, step, cycle, reduce } = useStoryLoop(n + 1, 1900, 1800)
  const Icon = STORY_ICONS[icon]

  return (
    <div ref={ref}>
      <StoryShell
        title={title}
        badge={badge}
        status={
          <StatusPill tone={step >= n ? 'emerald' : 'amber'}>
            {step >= n ? <CheckCircle2 className='h-3.5 w-3.5' /> : <AlertTriangle className='h-3.5 w-3.5' />}
            {step >= n ? 'All fixed' : `${n - step} open issues`}
          </StatusPill>
        }
        footer={
          <div className='flex items-center gap-3'>
            <span className='flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--app-primary)] text-white shadow-lg shadow-blue-600/30'>
              <Icon className='h-5 w-5' />
            </span>
            <div className='min-w-0 flex-1'>
              <p className='mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--app-primary)]'>
                Before → with Doorear · {Math.min(step, n)} of {n}
              </p>
              <StoryProgress count={n} step={step - 1} />
            </div>
          </div>
        }>
        <ul className='space-y-2.5 p-5 [perspective:900px]'>
          {rows.map((r, i) => {
            const fixed = i < step
            return (
              <li key={i} className='relative min-h-[64px]'>
                <AnimatePresence mode='wait' initial={false}>
                  <motion.div
                    key={`${cycle}-${i}-${fixed ? 'fix' : 'pain'}`}
                    initial={reduce ? false : { rotateX: -90, opacity: 0 }}
                    animate={{ rotateX: 0, opacity: 1 }}
                    exit={reduce ? undefined : { rotateX: 90, opacity: 0 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformOrigin: '50% 50%' }}
                    className={`flex items-start gap-3 rounded-2xl border p-3 ${
                      fixed
                        ? 'border-[var(--app-primary)]/25 bg-white shadow-[0_12px_28px_-18px_rgba(37,99,235,0.65)]'
                        : 'border-[var(--app-border)] bg-slate-50/90'
                    }`}>
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                        fixed ? 'bg-emerald-600 text-white' : 'bg-amber-100 text-amber-700'
                      }`}>
                      {fixed ? <Sparkles className='h-4 w-4' /> : <AlertTriangle className='h-4 w-4' />}
                    </span>
                    <div className='min-w-0'>
                      <p
                        className={`text-[10px] font-bold uppercase tracking-[0.14em] ${
                          fixed ? 'text-emerald-700' : 'text-amber-700'
                        }`}>
                        {fixed ? 'With Doorear' : 'Today'}
                      </p>
                      <p
                        className={`mt-0.5 line-clamp-2 text-[13px] font-medium leading-snug ${
                          fixed ? 'text-[var(--app-foreground)]' : 'text-[var(--app-muted)]'
                        }`}>
                        {fixed ? r.fix : r.pain}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </StoryShell>
    </div>
  )
}
