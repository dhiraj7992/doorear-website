'use client'

import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { IconBadge } from '../primitives'
import { DepthReveal, Spotlight, TiltCard } from './fx'

/**
 * Slate #0f172a band with the moving grid floor and a cursor light, as used
 * by the homepage AI section. Children render above the effects.
 */
export function StudioDarkBand({
  children,
  ariaLabel,
  className = '',
}: {
  children: ReactNode
  ariaLabel?: string
  className?: string
}) {
  return (
    <section
      aria-label={ariaLabel}
      className={`aigocy-dark-band relative overflow-hidden border-y border-white/10 py-14 md:py-20 ${className}`}>
      <div
        aria-hidden
        className='pointer-events-none absolute left-1/2 top-0 h-px w-[min(90%,720px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#6493ea]/60 to-transparent'
      />
      <div aria-hidden className='aigocy-orb pointer-events-none absolute -left-20 top-1/4 h-72 w-72 bg-[var(--app-primary)]/25' />
      <div aria-hidden className='pointer-events-none absolute -right-24 bottom-10 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl' />
      <div aria-hidden className='studio-floor studio-floor-dark pointer-events-none absolute inset-x-0 bottom-0 h-[45%] opacity-70'>
        <div className='studio-floor-grid' />
      </div>
      <Spotlight color='rgba(100,147,234,0.16)' size={640} className='relative z-10'>
        <div className='marketing-container relative z-10'>{children}</div>
      </Spotlight>
    </section>
  )
}

/** Dark glass card that tilts in 3D, for use inside StudioDarkBand. */
export function DarkTiltCard({
  icon,
  title,
  children,
  delay = 0,
  titleAs: Title = 'h3',
}: {
  icon?: LucideIcon
  title: string
  children: ReactNode
  delay?: number
  titleAs?: 'h2' | 'h3'
}) {
  return (
    <DepthReveal delay={delay} className='h-full'>
      <TiltCard dark className='h-full'>
        <article className='aigocy-dark-card studio-orbit-border group relative h-full overflow-hidden rounded-2xl p-6 lg:p-7'>
          <div aria-hidden className='pointer-events-none absolute -right-10 -top-12 h-44 w-44 rounded-full bg-[var(--app-primary)]/20 blur-3xl' />
          {icon ? <IconBadge icon={icon} size='lg' className='bg-white/10 text-[#93b4f5] ring-white/15' /> : null}
          <Title className={`${icon ? 'mt-4' : ''} text-lg font-semibold text-white md:text-xl`}>{title}</Title>
          <div className='mt-3 text-sm leading-relaxed text-white/70 [&_strong]:text-white'>{children}</div>
        </article>
      </TiltCard>
    </DepthReveal>
  )
}
