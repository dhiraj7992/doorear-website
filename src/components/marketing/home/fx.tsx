'use client'

import { useSafeReducedMotion } from '@/lib/use-safe-reduced-motion'
/**
 * Homepage motion primitives: 3D tilt cards, cursor spotlights, scroll progress,
 * and scroll-linked reveals. Every effect is disabled for prefers-reduced-motion
 * and for coarse pointers (touch) where hover tilt makes no sense.
 */

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

function useFinePointer() {
  const [fine, setFine] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setFine(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return fine
}

/** Card that tilts in 3D toward the cursor with a soft specular glare. */
export function TiltCard({
  children,
  className,
  innerClassName,
  max = 8,
  glare = true,
  dark = false,
}: {
  children: ReactNode
  className?: string
  innerClassName?: string
  max?: number
  glare?: boolean
  dark?: boolean
}) {
  const reduce = useSafeReducedMotion()
  const fine = useFinePointer()
  const enabled = !reduce && fine
  const ref = useRef<HTMLDivElement>(null)
  const rx = useSpring(0, { stiffness: 180, damping: 18, mass: 0.4 })
  const ry = useSpring(0, { stiffness: 180, damping: 18, mass: 0.4 })
  const gx = useMotionValue(50)
  const gy = useMotionValue(50)
  const glareBg = useMotionTemplate`radial-gradient(420px circle at ${gx}% ${gy}%, ${
    dark ? 'rgba(100,147,234,0.22)' : 'rgba(37,99,235,0.10)'
  }, transparent 60%)`

  const onMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!enabled || !ref.current) return
      const r = ref.current.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      ry.set((px - 0.5) * max * 2)
      rx.set(-(py - 0.5) * max * 2)
      gx.set(px * 100)
      gy.set(py * 100)
    },
    [enabled, max, rx, ry, gx, gy]
  )
  const onLeave = useCallback(() => {
    rx.set(0)
    ry.set(0)
  }, [rx, ry])

  return (
    <div className={cn('[perspective:1100px]', className)}>
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={enabled ? { rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' } : undefined}
        className={cn('group/tilt relative h-full will-change-transform', innerClassName)}>
        {children}
        {glare && enabled ? (
          <motion.span
            aria-hidden
            style={{ background: glareBg }}
            className='pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100'
          />
        ) : null}
      </motion.div>
    </div>
  )
}

/** Container that paints a soft light following the cursor. */
export function Spotlight({
  children,
  className,
  color = 'rgba(37,99,235,0.16)',
  size = 520,
}: {
  children: ReactNode
  className?: string
  color?: string
  size?: number
}) {
  const reduce = useSafeReducedMotion()
  const x = useMotionValue(-1000)
  const y = useMotionValue(-1000)
  const bg = useMotionTemplate`radial-gradient(${size}px circle at ${x}px ${y}px, ${color}, transparent 65%)`
  return (
    <div
      className={cn('relative', className)}
      onPointerMove={(e) => {
        if (reduce) return
        const r = e.currentTarget.getBoundingClientRect()
        x.set(e.clientX - r.left)
        y.set(e.clientY - r.top)
      }}
      onPointerLeave={() => {
        x.set(-1000)
        y.set(-1000)
      }}>
      {!reduce ? (
        <motion.div
          aria-hidden
          style={{ background: bg }}
          className='pointer-events-none absolute inset-0 z-0'
        />
      ) : null}
      {children}
    </div>
  )
}

/** Thin brand-gradient bar showing page scroll progress. */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 })
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className='fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[var(--app-primary)] via-[#6493ea] to-amber-500'
    />
  )
}

/** Reveal that rises out of depth (rotateX + translateZ) as it enters the viewport. */
export function DepthReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const reduce = useSafeReducedMotion()
  return (
    <div className={cn('[perspective:1200px]', className)}>
      <motion.div
        className='h-full'
        initial={reduce ? false : { opacity: 0, y: 40, rotateX: 14, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, delay: reduce ? 0 : delay, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: '50% 100%' }}>
        {children}
      </motion.div>
    </div>
  )
}

/** Splits a heading into words that slide up from a mask, staggered. */
export function WordReveal({
  text,
  className,
  delay = 0,
}: {
  text: string
  className?: string
  delay?: number
}) {
  const reduce = useSafeReducedMotion()
  const words = text.split(' ')
  if (reduce) return <span className={className}>{text}</span>
  // In-view is observed on the parent: the words start clipped by their masks,
  // so observing them individually would never fire.
  return (
    <motion.span
      className={className}
      initial='hidden'
      whileInView='show'
      viewport={{ once: true, margin: '-40px' }}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className='inline-block overflow-hidden pb-[0.08em] align-bottom'>
          <motion.span
            className='inline-block'
            variants={{ hidden: { y: '105%' }, show: { y: '0%' } }}
            transition={{ duration: 0.7, delay: delay + i * 0.045, ease: [0.16, 1, 0.3, 1] }}>
            {w}
          </motion.span>
          {i < words.length - 1 ? '\u00a0' : null}
        </span>
      ))}
    </motion.span>
  )
}

/** Horizontal parallax drift tied to section scroll position. */
export function ParallaxY({
  children,
  className,
  distance = 60,
}: {
  children: ReactNode
  className?: string
  distance?: number
}) {
  const reduce = useSafeReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance])
  return (
    <motion.div ref={ref} style={reduce ? undefined : { y }} className={className}>
      {children}
    </motion.div>
  )
}
