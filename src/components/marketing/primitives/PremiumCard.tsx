'use client'

import { DepthReveal, TiltCard } from '../home/fx'
import { cn } from '@/lib/cn'
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react'

type PremiumCardProps<T extends ElementType = 'article'> = {
  as?: T
  children: ReactNode
  className?: string
  /** Classes for the outermost wrapper (e.g. grid spans) when the card is wrapped for tilt/reveal. */
  outerClassName?: string
  glass?: boolean
  hoverLift?: boolean
  reveal?: boolean
  revealDelay?: number
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'children' | 'className'>

const baseClasses =
  'group relative overflow-hidden rounded-2xl border border-[var(--app-border)] shadow-sm ring-1 ring-black/[0.03] transition-[border-color,box-shadow,transform] duration-300'

const glassClasses =
  'bg-[var(--app-card)]/85 backdrop-blur-md'

const solidClasses = 'bg-[var(--app-card)]'

const hoverClasses =
  'h-full hover:border-[var(--app-primary)]/25 hover:shadow-xl hover:shadow-[var(--app-primary)]/12'

export default function PremiumCard<T extends ElementType = 'article'>({
  as,
  children,
  className,
  outerClassName,
  glass = false,
  hoverLift = true,
  reveal = false,
  revealDelay = 0,
  ...props
}: PremiumCardProps<T>) {
  const Component = (as ?? 'article') as ElementType

  const card = (
    <Component
      className={cn(
        baseClasses,
        glass ? glassClasses : solidClasses,
        hoverLift && hoverClasses,
        !hoverLift && !reveal && outerClassName,
        className
      )}
      {...props}>
      <div
        aria-hidden
        className='pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--app-primary)]/35 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100'
      />
      {children}
    </Component>
  )

  // Hoverable cards tilt in 3D toward the cursor (fine pointers only, off for reduced motion).
  const body = hoverLift ? (
    <TiltCard max={6} className={cn('h-full', !reveal && outerClassName)}>
      {card}
    </TiltCard>
  ) : (
    card
  )

  if (!reveal) return body

  return (
    <DepthReveal className={cn('h-full', outerClassName)} delay={revealDelay}>
      {body}
    </DepthReveal>
  )
}
