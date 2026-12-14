'use client'

import { Fragment } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/cn'
import { IconBadge, PremiumCard } from './primitives'
import { DepthReveal, TiltCard } from './home/fx'

export type FeatureItem = {
  icon: LucideIcon
  title: string
  body: string
  bullets?: string[]
}

type FeatureGridProps = {
  items: FeatureItem[]
  columns?: 2 | 3
  /** AIGOCY-style asymmetric grid (homepage) */
  bento?: boolean
  /** Homepage studio mode: 3D tilt cards with depth reveal */
  interactive?: boolean
}

export default function FeatureGrid({
  items,
  columns = 3,
  bento = false,
  interactive = false,
}: FeatureGridProps) {
  const grid = bento && interactive
    ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
    : bento
    ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr'
    : columns === 2
      ? 'md:grid-cols-2'
      : 'sm:grid-cols-2 lg:grid-cols-3'

  return (
    <div className={`grid gap-6 lg:gap-7 ${grid}`}>
      {items.map((item, i) => {
        const Icon = item.icon
        const bentoClass =
          bento && i === 0
            ? 'md:col-span-2 lg:row-span-2 lg:min-h-[280px]'
            : bento && i === 1
              ? 'lg:col-start-3'
              : ''
        const wide =
          interactive && bento && i === items.length - 1 && items.length % 3 === 1
        const bulletsList =
          item.bullets && item.bullets.length > 0 ? (
            <ul
              className={cn(
                'space-y-2.5 text-xs leading-relaxed text-[var(--app-foreground)]/90',
                wide
                  ? 'mt-5 border-t border-[var(--app-border)] pt-5 md:mt-0 md:border-l md:border-t-0 md:pl-8 md:pt-1'
                  : 'mt-5 border-t border-[var(--app-border)] pt-5'
              )}>
              {item.bullets.map((b) => (
                <li key={b} className='flex gap-2.5'>
                  <span className='mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--app-primary)]' aria-hidden />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          ) : null
        const card = wide ? (
          <PremiumCard
            as='article'
            glass
            hoverLift={false}
            className='studio-orbit-border grid h-full gap-0 p-6 md:grid-cols-[1.3fr_1fr] md:items-center md:gap-8 lg:p-8'>
            <div>
              <IconBadge icon={Icon} size='md' />
              <h3 className='mt-4 text-xl font-semibold tracking-tight text-[var(--app-foreground)]'>{item.title}</h3>
              <p className='mt-2.5 text-sm leading-relaxed text-[var(--app-muted)]'>{item.body}</p>
            </div>
            {bulletsList}
          </PremiumCard>
        ) : (
          <PremiumCard
            as='article'
            glass
            reveal={!interactive}
            hoverLift={!interactive}
            revealDelay={Math.min(i * 0.05, 0.35)}
            outerClassName={!interactive ? bentoClass : undefined}
            className={cn('p-6 lg:p-7', interactive && 'studio-orbit-border h-full', !interactive && 'h-full')}>
            <IconBadge icon={Icon} size='md' />
            <h3 className='mt-4 text-lg font-semibold tracking-tight text-[var(--app-foreground)]'>
              {item.title}
            </h3>
            <p className='mt-2.5 text-sm leading-relaxed text-[var(--app-muted)]'>
              {item.body}
            </p>
            {item.bullets && item.bullets.length > 0 ? (
              <ul className='mt-5 space-y-2.5 border-t border-[var(--app-border)] pt-5 text-xs leading-relaxed text-[var(--app-foreground)]/90'>
                {item.bullets.map((b) => (
                  <li key={b} className='flex gap-2.5'>
                    <span
                      className='mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--app-primary)]'
                      aria-hidden
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </PremiumCard>
        )
        if (!interactive) return <Fragment key={item.title}>{card}</Fragment>
        const studioSpan = wide ? 'md:col-span-2 lg:col-span-3' : ''
        return (
          <DepthReveal key={item.title} delay={Math.min((i % 3) * 0.1, 0.3)} className={cn('h-full', studioSpan)}>
            <TiltCard max={6} className='h-full'>
              {card}
            </TiltCard>
          </DepthReveal>
        )
      })}
    </div>
  )
}
