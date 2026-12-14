'use client'

import { useSafeReducedMotion } from '@/lib/use-safe-reduced-motion'
import Image from 'next/image'
import { LinkButton } from '@/components/ui'
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowRight, Quote, Sparkles } from 'lucide-react'
import { useRef, type ReactNode } from 'react'
import { ScrollProgressBar } from './home/fx'
import ProductMotionVisual, { type ProductMotionVariant } from './ProductMotionVisual'

export type MarketingPageHeroProps = {
  eyebrow: string
  title: ReactNode
  description: ReactNode
  extra?: ReactNode
  /** Short, quotable one-line answer for readers and AI assistants. */
  summary?: ReactNode
  /** Page-specific animated story (decorative). Takes precedence over image / motionVisual. */
  story?: ReactNode
  imageWrapperClassName?: string
  image?: { src: string; alt: string }
  motionVisual?: { variant: ProductMotionVariant }
  imageCaption?: string
  imagePresentation?: 'default' | 'productUi'
  cta?: { href: string; label: string }
  secondaryCta?: { href: string; label: string }
}

const ease = [0.16, 1, 0.3, 1] as const

/**
 * Shared hero for every marketing page, in the homepage "studio" style:
 * aurora + moving grid floor, a 3D stage that tilts toward the cursor and
 * recedes on scroll, and a page-specific story animation. The H1 and intro
 * paint immediately (no opacity animation) to protect LCP.
 */
export default function MarketingPageHero({
  eyebrow,
  title,
  description,
  extra,
  summary,
  story,
  imageWrapperClassName,
  image,
  motionVisual,
  imageCaption,
  imagePresentation = 'default',
  cta,
  secondaryCta,
}: MarketingPageHeroProps) {
  const reduce = useSafeReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const isProductUi = imagePresentation === 'productUi'
  const hasVisual = Boolean(story || motionVisual || image)

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 70])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -30])

  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const tiltY = useSpring(useTransform(px, [-1, 1], [-7, 4]), { stiffness: 90, damping: 18 })
  const tiltX = useSpring(useTransform(py, [-1, 1], [4, -4]), { stiffness: 90, damping: 18 })

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16, filter: 'blur(6px)' },
          animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
          transition: { duration: 0.75, delay, ease },
        }

  return (
    <section
      ref={sectionRef}
      onPointerMove={(e) => {
        if (reduce || !hasVisual) return
        const r = e.currentTarget.getBoundingClientRect()
        px.set(((e.clientX - r.left) / r.width - 0.5) * 2)
        py.set(((e.clientY - r.top) / r.height - 0.5) * 2)
      }}
      className='studio-hero studio-page-hero relative isolate py-0 overflow-hidden border-b border-[var(--app-border)]/60'>
      <ScrollProgressBar />
      <div aria-hidden className='studio-aurora pointer-events-none absolute inset-0 -z-10' />
      <div aria-hidden className='studio-floor pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[46%]'>
        <div className='studio-floor-grid' />
      </div>
      <div aria-hidden className='studio-noise pointer-events-none absolute inset-0 -z-10' />

      <div
        className={`marketing-container relative grid items-center content-center gap-8 pb-10 pt-6 lg:min-h-[min(calc(100svh-70px),52rem)] md:pb-12 md:pt-8 lg:gap-10 lg:pb-12 lg:pt-8 xl:gap-14 [@media(min-width:1024px)_and_(max-height:760px)]:pb-8 [@media(min-width:1024px)_and_(max-height:760px)]:pt-5 ${
          hasVisual ? 'lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]' : ''
        }`}>
        <motion.div
          style={reduce ? undefined : { y: textY }}
          className={`relative z-10 flex min-w-0 flex-col ${hasVisual ? 'max-w-2xl' : 'max-w-3xl'}`}>
          <motion.p
            {...fade(0)}
            className='studio-eyebrow inline-flex w-fit max-w-full items-center gap-2.5 rounded-full px-4 py-2 text-xs font-semibold text-[var(--app-foreground)]'>
            <span className='relative flex h-2 w-2 shrink-0'>
              <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--app-primary)] opacity-60 motion-reduce:hidden' />
              <span className='relative inline-flex h-2 w-2 rounded-full bg-[var(--app-primary)]' />
            </span>
            <Sparkles className='h-3.5 w-3.5 shrink-0 text-amber-600' aria-hidden />
            <span>{eyebrow}</span>
          </motion.p>

          <h1 className='mt-4 text-[2.1rem] font-extrabold leading-[1.07] tracking-[-0.03em] text-[var(--app-foreground)] sm:text-[2.5rem] md:text-[2.75rem] lg:text-[2.6rem] xl:text-[2.9rem] [@media(min-width:1280px)_and_(min-height:880px)]:text-[3.3rem] [@media(min-width:1024px)_and_(max-height:760px)]:text-[2.3rem]'>
            {title}
          </h1>

          <div className='mt-4 max-w-xl text-base leading-relaxed text-[var(--app-muted)] md:text-[17px] md:leading-[1.6] [@media(min-width:1280px)_and_(min-height:880px)]:text-lg [@media(min-width:1024px)_and_(max-height:760px)]:text-[15px]'>
            {description}
          </div>

          {extra ? (
            <motion.div {...fade(0.12)} className='mt-3 max-w-xl text-sm leading-relaxed text-[var(--app-muted)] md:text-[15px]'>
              {extra}
            </motion.div>
          ) : null}

          {cta || secondaryCta ? (
            <motion.div {...fade(0.24)} className='mt-6 flex flex-wrap items-center gap-3'>
              {cta ? (
                <LinkButton
                  href={cta.href}
                  variant='primary'
                  size='hero'
                  className='studio-cta-primary group relative overflow-hidden shadow-xl shadow-blue-600/30'>
                  <span className='relative z-10 inline-flex items-center gap-2'>
                    {cta.label}
                    <ArrowRight className='h-4 w-4 transition group-hover:translate-x-1' />
                  </span>
                </LinkButton>
              ) : null}
              {secondaryCta ? (
                <LinkButton
                  href={secondaryCta.href}
                  variant='secondary'
                  size='hero'
                  secondaryTone='muted'
                  className='bg-white/80 backdrop-blur-md'>
                  {secondaryCta.label}
                </LinkButton>
              ) : null}
            </motion.div>
          ) : null}
          {summary ? (
            <motion.p
              {...fade(0.18)}
              className='mt-6 flex max-w-xl gap-2.5 rounded-2xl border border-[var(--app-primary)]/15 bg-white/75 px-3.5 py-2.5 text-[13px] font-medium leading-relaxed text-[var(--app-foreground)] shadow-sm backdrop-blur-md'>
              <Quote className='mt-0.5 h-4 w-4 shrink-0 text-[var(--app-primary)]' aria-hidden />
              <span>
                <span className='font-bold'>In short: </span>
                {summary}
              </span>
            </motion.p>
          ) : null}

        </motion.div>

        {hasVisual ? (
          <div className={`relative w-full [perspective:1400px] ${imageWrapperClassName ?? ''}`}>
            <motion.div
              initial={reduce ? false : { opacity: 0, rotateX: 18, rotateY: -16, y: 40 }}
              animate={{ opacity: 1, rotateX: 0, rotateY: 0, y: 0 }}
              transition={{ duration: 1.1, delay: 0.1, ease }}
              style={reduce ? undefined : { y: stageY }}
              className='relative mx-auto w-full max-w-[580px] [@media(min-width:1280px)_and_(min-height:880px)]:max-w-[620px] [@media(min-width:1024px)_and_(max-height:760px)]:max-w-[500px]'>
              <motion.div
                style={reduce ? undefined : { rotateY: tiltY, rotateX: tiltX, transformStyle: 'preserve-3d' }}
                className='relative'>
                <div
                  aria-hidden
                  className='hero-image-glow pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-[var(--app-primary)]/20 via-[#6493ea]/10 to-amber-500/10 blur-2xl'
                />
                {story ? (
                  <div aria-hidden>{story}</div>
                ) : (
                  <div
                    className={`aigocy-visual-frame relative overflow-hidden ${isProductUi ? 'rounded-xl' : 'rounded-[1.75rem]'}`}>
                    {motionVisual ? (
                      <ProductMotionVisual variant={motionVisual.variant} aspectClassName='aspect-[16/10]' />
                    ) : image ? (
                      <div className='relative aspect-[16/10] w-full'>
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          className='hero-image-modern object-cover'
                          sizes='(max-width: 1024px) 100vw, 42vw'
                          priority
                        />
                      </div>
                    ) : null}
                  </div>
                )}
              </motion.div>
            </motion.div>
            {imageCaption ? (
              <p className='mx-auto mt-4 max-w-[600px] text-center text-sm leading-relaxed text-[var(--app-muted)]'>
                {imageCaption}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  )
}
