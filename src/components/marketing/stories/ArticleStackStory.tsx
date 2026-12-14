'use client'

import { motion } from 'framer-motion'
import { BookOpen, Clock } from 'lucide-react'
import { StatusPill, StoryProgress, StoryShell, useStoryLoop } from './StoryShell'

export type StackItem = { tag: string; title: string; meta?: string }

/**
 * A 3D deck of real article / guide / term cards. The front card lifts off
 * and slides to the back, so the deck keeps cycling through the library.
 */
export default function ArticleStackStory({
  title,
  badge,
  items,
  readingLabel = 'Reading now',
}: {
  title: string
  badge?: string
  items: StackItem[]
  readingLabel?: string
}) {
  const list = items.slice(0, 6)
  const { ref, step, cycle, reduce } = useStoryLoop(list.length, 2300)
  const visible = 4

  return (
    <div ref={ref}>
      <StoryShell
        title={title}
        badge={badge}
        status={
          <StatusPill tone='blue'>
            <BookOpen className='h-3.5 w-3.5' />
            {items.length} in library
          </StatusPill>
        }
        footer={
          <>
            <StoryProgress count={list.length} step={step} />
            <p className='mt-3 truncate text-[12px] font-medium text-[var(--app-muted)]'>
              <span className='font-bold uppercase tracking-[0.14em] text-[var(--app-primary)]'>{readingLabel} · </span>
              {list[step].title}
            </p>
          </>
        }>
        <div className='relative h-[250px] [perspective:1200px]'>
          {list.map((item, i) => {
            const pos = (i - step + list.length) % list.length // 0 = front
            if (pos >= visible) return null
            return (
              <motion.article
                key={`${item.title}-${i}`}
                initial={false}
                animate={{
                  y: pos * -16,
                  z: pos * -60,
                  scale: 1 - pos * 0.05,
                  rotateX: pos * 4,
                  opacity: pos === visible - 1 ? 0.35 : 1,
                }}
                transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 120, damping: 18 }}
                style={{ zIndex: visible - pos, transformStyle: 'preserve-3d' }}
                className={`absolute inset-x-6 bottom-6 top-[64px] flex flex-col rounded-2xl border p-5 ${
                  pos === 0
                    ? 'border-[var(--app-primary)]/25 bg-white shadow-[0_30px_60px_-30px_rgba(15,23,42,0.55)]'
                    : 'border-[var(--app-border)] bg-white/95 shadow-md'
                }`}>
                <span className='w-fit rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--app-primary)]'>
                  {item.tag}
                </span>
                <p className='mt-3 line-clamp-3 text-[17px] font-bold leading-snug tracking-tight text-[var(--app-foreground)]'>
                  {item.title}
                </p>
                {item.meta ? (
                  <p className='mt-auto flex items-center gap-1.5 pt-3 text-[11.5px] font-medium text-[var(--app-muted)]'>
                    <Clock className='h-3.5 w-3.5' />
                    {item.meta}
                  </p>
                ) : null}
                {pos === 0 && !reduce ? (
                  <motion.span
                    key={`bar-${cycle}-${step}`}
                    className='absolute inset-x-0 bottom-0 h-1 origin-left rounded-b-2xl bg-gradient-to-r from-[var(--app-primary)] to-amber-500'
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 2.2, ease: 'linear' }}
                  />
                ) : null}
              </motion.article>
            )
          })}
        </div>
      </StoryShell>
    </div>
  )
}
