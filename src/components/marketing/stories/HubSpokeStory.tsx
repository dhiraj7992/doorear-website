'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, Layers } from 'lucide-react'
import { STORY_ICONS, type StoryIconKey } from './icons'
import { StatusPill, StoryProgress, StoryShell, useStoryLoop } from './StoryShell'

export type SpokeNode = { icon: StoryIconKey; label: string; detail: string }

const SIZE = 320
const R = 118

/**
 * Several parties (audiences, systems) orbit Doorear. In turn, each one sends
 * a pulse into the shared workspace and the footer says what it gets there.
 */
export default function HubSpokeStory({
  title,
  badge,
  nodes,
  centerLabel = 'Doorear',
  centerSub = 'One workspace',
  tag = 'What they run on Doorear',
}: {
  title: string
  badge?: string
  nodes: SpokeNode[]
  centerLabel?: string
  centerSub?: string
  tag?: string
}) {
  const { ref, step, cycle, reduce } = useStoryLoop(nodes.length, 2300)
  const current = nodes[step]
  const pts = nodes.map((_, i) => {
    const a = (-90 + (360 / nodes.length) * i) * (Math.PI / 180)
    return { x: SIZE / 2 + R * Math.cos(a), y: SIZE / 2 + R * Math.sin(a) }
  })

  return (
    <div ref={ref}>
      <StoryShell
        title={title}
        badge={badge}
        status={
          <StatusPill>
            <Layers className='h-3.5 w-3.5' />
            Shared data model
          </StatusPill>
        }
        footer={
          <>
            <StoryProgress count={nodes.length} step={step} />
            <motion.div
              key={`${cycle}-${step}`}
              initial={reduce ? false : { opacity: 0, y: 12, rotateX: -30 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className='mt-4 flex min-h-[60px] items-start gap-3'>
              <span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--app-primary)] text-white shadow-lg shadow-blue-600/30'>
                <CheckCircle2 className='h-5 w-5' />
              </span>
              <div className='min-w-0'>
                <p className='text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--app-primary)]'>
                  {current.label} · {tag}
                </p>
                <p className='mt-1 text-sm font-semibold leading-snug text-[var(--app-foreground)] sm:text-[15px]'>
                  {current.detail}
                </p>
              </div>
            </motion.div>
          </>
        }>
        <div className='relative mx-auto aspect-square w-full max-w-[340px] p-2'>
          <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className='absolute inset-0 h-full w-full overflow-visible'>
            <circle cx={SIZE / 2} cy={SIZE / 2} r={R} fill='none' stroke='#e2e8f0' strokeWidth='1.5' strokeDasharray='3 8' className='studio-route-dash' />
            <circle cx={SIZE / 2} cy={SIZE / 2} r={R * 0.55} fill='none' stroke='#e2e8f0' strokeWidth='1' />
            {pts.map((p, i) => (
              <line
                key={i}
                x1={p.x}
                y1={p.y}
                x2={SIZE / 2}
                y2={SIZE / 2}
                stroke={i === step ? 'url(#spoke-grad)' : '#e2e8f0'}
                strokeWidth={i === step ? 3 : 1.5}
                strokeLinecap='round'
                style={{ transition: 'stroke-width 0.3s' }}
              />
            ))}
            <defs>
              <linearGradient id='spoke-grad' x1='0' x2='1'>
                <stop offset='0%' stopColor='#f59e0b' />
                <stop offset='100%' stopColor='#2563eb' />
              </linearGradient>
            </defs>
            {!reduce ? (
              <motion.circle
                key={`pulse-${cycle}-${step}`}
                r='6'
                fill='#f59e0b'
                stroke='#fff'
                strokeWidth='2'
                initial={{ cx: pts[step].x, cy: pts[step].y, opacity: 1 }}
                animate={{ cx: SIZE / 2, cy: SIZE / 2, opacity: [1, 1, 0] }}
                transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1], delay: 0.25 }}
              />
            ) : null}
          </svg>

          {/* center hub */}
          <div className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2'>
            {!reduce ? (
              <motion.span
                key={`ring-${cycle}-${step}`}
                className='absolute inset-0 rounded-3xl bg-[var(--app-primary)]/25'
                initial={{ scale: 1, opacity: 0.8 }}
                animate={{ scale: 1.6, opacity: 0 }}
                transition={{ duration: 1, delay: 1.2 }}
              />
            ) : null}
            <div className='relative flex h-[92px] w-[92px] flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-center shadow-[0_20px_40px_-16px_rgba(15,23,42,0.7)] ring-1 ring-white/10'>
              <span className='text-sm font-extrabold tracking-tight text-white'>{centerLabel}</span>
              <span className='mt-0.5 text-[10px] font-medium text-[#93b4f5]'>{centerSub}</span>
            </div>
          </div>

          {/* nodes */}
          {nodes.map((n, i) => {
            const Icon = STORY_ICONS[n.icon]
            const active = i === step
            return (
              <div
                key={n.label}
                className='absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5'
                style={{ left: `${(pts[i].x / SIZE) * 100}%`, top: `${(pts[i].y / SIZE) * 100}%` }}>
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl border transition-all duration-300 ${
                    active
                      ? 'scale-110 border-transparent bg-[var(--app-primary)] text-white shadow-[0_14px_28px_-10px_rgba(37,99,235,0.75)]'
                      : 'border-[var(--app-border)] bg-white text-[var(--app-primary)] shadow-sm'
                  }`}>
                  <Icon className='h-5 w-5' />
                </span>
                <span
                  className={`whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    active ? 'bg-white text-[var(--app-foreground)] shadow-sm' : 'text-[var(--app-muted)]'
                  }`}>
                  {n.label}
                </span>
              </div>
            )
          })}
        </div>
      </StoryShell>
    </div>
  )
}
