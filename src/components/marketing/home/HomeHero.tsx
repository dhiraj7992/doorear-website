'use client'

import { useSafeReducedMotion } from '@/lib/use-safe-reduced-motion'
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  MapPin,
  PackageCheck,
  Sparkle,
  Sparkles,
} from 'lucide-react'
import { useRef } from 'react'
import { LinkButton } from '@/components/ui'
import { trackEvent } from '@/lib/analytics'
import { APP_SIGNUP_URL } from '../site-config'
import HeroJourney3D from './HeroJourney3D'

const ease = [0.16, 1, 0.3, 1] as const

const chips = [
  { icon: Bot, label: 'AI exception copilot', color: 'text-[var(--app-primary)]' },
  { icon: Sparkle, label: 'SLA risk signals', color: 'text-amber-600' },
  { icon: PackageCheck, label: 'Stage-aware audit trail', color: 'text-emerald-600' },
]

export default function HomeHero() {
  const reduce = useSafeReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)

  // Scroll: the 3D stage flattens and recedes as the hero leaves the viewport.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -40])

  // Pointer: the stage tilts toward the cursor.
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const tiltY = useSpring(useTransform(px, [-1, 1], [-8, 4]), { stiffness: 90, damping: 18 })
  const tiltX = useSpring(useTransform(py, [-1, 1], [4, -4]), { stiffness: 90, damping: 18 })

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18, filter: 'blur(6px)' },
          animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
          transition: { duration: 0.8, delay, ease },
        }

  return (
    <section
      ref={sectionRef}
      aria-labelledby='home-hero-title'
      onPointerMove={(e) => {
        if (reduce) return
        const r = e.currentTarget.getBoundingClientRect()
        px.set(((e.clientX - r.left) / r.width - 0.5) * 2)
        py.set(((e.clientY - r.top) / r.height - 0.5) * 2)
      }}
      className='studio-hero relative isolate py-0 overflow-hidden border-b border-[var(--app-border)]/60'>
      {/* Ambient layers */}
      <div aria-hidden className='studio-aurora pointer-events-none absolute inset-0 -z-10' />
      <div aria-hidden className='studio-floor pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[46%]'>
        <div className='studio-floor-grid' />
      </div>
      <div aria-hidden className='studio-noise pointer-events-none absolute inset-0 -z-10' />

      <div className='marketing-container relative grid items-center content-center gap-8 pb-10 pt-6 lg:min-h-[min(calc(100svh-70px),52rem)] md:pb-12 md:pt-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10 lg:pb-12 lg:pt-8 xl:gap-14 [@media(min-width:1024px)_and_(max-height:760px)]:pb-8 [@media(min-width:1024px)_and_(max-height:760px)]:pt-5'>
        <motion.div style={reduce ? undefined : { y: textY }} className='relative z-10 flex min-w-0 max-w-2xl flex-col'>
          <motion.p
            {...fade(0)}
            className='studio-eyebrow inline-flex w-fit max-w-full items-center gap-2.5 rounded-full px-4 py-2 text-xs font-semibold text-[var(--app-foreground)]'>
            <span className='relative flex h-2 w-2 shrink-0'>
              <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--app-primary)] opacity-60 motion-reduce:hidden' />
              <span className='relative inline-flex h-2 w-2 rounded-full bg-[var(--app-primary)]' />
            </span>
            <Sparkles className='h-3.5 w-3.5 shrink-0 text-amber-600' aria-hidden />
            <span>Logistics marketplace &amp; operating system for Indian supply chains</span>
          </motion.p>

          {/* H1 and intro paragraph paint immediately (no opacity animation) to protect LCP. */}
          <h1
            id='home-hero-title'
            className='mt-4 text-[2.2rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-[var(--app-foreground)] sm:text-[2.75rem] md:text-[3rem] lg:text-[2.8rem] xl:text-[3.15rem] [@media(min-width:1280px)_and_(min-height:880px)]:text-[3.5rem] [@media(min-width:1024px)_and_(max-height:760px)]:text-[2.45rem]'>
            Logistics management software for{' '}
            <span className='studio-gradient-text'>courier &amp; 3PL networks</span>
          </h1>

          <p
            className='mt-4 max-w-xl text-base leading-relaxed text-[var(--app-muted)] md:text-[17px] md:leading-[1.6] [@media(min-width:1280px)_and_(min-height:880px)]:text-lg [@media(min-width:1024px)_and_(max-height:760px)]:text-[15px]'>
            Doorear is a logistics marketplace and operating system—book and track shipments,
            coordinate hubs and delivery runs, and read MIS the way dispatchers work, with
            assistive AI for risk, exceptions, and branch-aware decisions.
          </p>

          <motion.ul {...fade(0.2)} className='mt-5 flex flex-wrap items-center gap-2.5' aria-label='Highlights'>
            {chips.map((chip) => {
              const ChipIcon = chip.icon
              return (
                <li
                  key={chip.label}
                  className='inline-flex items-center gap-2 rounded-full border border-[var(--app-border)]/80 bg-white/75 px-3.5 py-2 text-xs font-semibold text-[var(--app-foreground)] shadow-sm backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[var(--app-primary)]/30 hover:shadow-md'>
                  <ChipIcon className={`h-4 w-4 ${chip.color}`} aria-hidden />
                  {chip.label}
                </li>
              )
            })}
          </motion.ul>

          <motion.div {...fade(0.28)} className='mt-6 flex flex-wrap items-center gap-3'>
            <LinkButton
              href={APP_SIGNUP_URL}
              variant='primary'
              size='hero'
              onClick={() => trackEvent('marketing_signup_click', { source: 'home_hero', cta: 'get_started' })}
              className='studio-cta-primary group relative overflow-hidden shadow-xl shadow-blue-600/30'>
              <span className='relative z-10 inline-flex items-center gap-2'>
                Get Started
                <ArrowRight className='h-4 w-4 transition group-hover:translate-x-1' />
              </span>
            </LinkButton>
            <LinkButton
              href='/contact'
              variant='secondary'
              size='hero'
              secondaryTone='muted'
              onClick={() => trackEvent('marketing_demo_click', { source: 'home_hero', cta: 'book_demo' })}
              className='bg-white/80 backdrop-blur-md'>
              Book Demo
            </LinkButton>
          </motion.div>

          <motion.p {...fade(0.36)} className='mt-5 flex items-center gap-2 text-xs font-medium text-[var(--app-muted)]'>
            <CheckCircle2 className='h-4 w-4 text-emerald-600' aria-hidden />
            Free trial available · Built for multi-branch courier &amp; 3PL teams in India
          </motion.p>
        </motion.div>

        {/* Story stage: how a shipment moves, and what Doorear does at each stop. Decorative.
            Interactive Three.js scene on desktop/tablet; SVG story on mobile and reduced motion. */}
        <div aria-hidden className='relative w-full [perspective:1400px]'>
          <motion.div
            initial={reduce ? false : { opacity: 0, rotateX: 18, rotateY: -16, y: 40 }}
            animate={{ opacity: 1, rotateX: 0, rotateY: 0, y: 0 }}
            transition={{ duration: 1.1, delay: 0.1, ease }}
            style={reduce ? undefined : { y: stageY }}
            className='relative mx-auto w-full max-w-[580px] [@media(min-width:1280px)_and_(min-height:880px)]:max-w-[620px] [@media(min-width:1024px)_and_(max-height:760px)]:max-w-[500px]'>
            <motion.div
              style={reduce ? undefined : { rotateY: tiltY, rotateX: tiltX, transformStyle: 'preserve-3d' }}
              className='relative'>
              <div className='hero-image-glow pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-[var(--app-primary)]/20 via-[#6493ea]/10 to-amber-500/10 blur-2xl' />
              <HeroJourney3D />

              <div
                style={{ transform: 'translateZ(60px)' }}
                className='studio-float-a absolute -left-4 -top-5 hidden items-center gap-2 rounded-full border border-white/70 bg-white/95 px-3.5 py-2 text-xs font-semibold text-[var(--app-foreground)] shadow-[0_18px_40px_-20px_rgba(15,23,42,0.5)] sm:flex lg:-left-8'>
                <Bot className='h-4 w-4 text-[var(--app-primary)]' />
                Assistive AI, human-in-the-loop
              </div>
              <div
                style={{ transform: 'translateZ(80px)' }}
                className='studio-float-c absolute -right-3 -top-5 hidden items-center gap-2 rounded-full border border-white/10 bg-[#0f172a] px-3.5 py-2 text-xs font-semibold text-white shadow-[0_18px_40px_-20px_rgba(15,23,42,0.7)] sm:flex lg:-right-6'>
                <MapPin className='h-4 w-4 text-amber-400' />
                Multi-branch, one system
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <div aria-hidden className='pointer-events-none absolute bottom-4 left-1/2 hidden -translate-x-1/2 xl:block'>
        <div className='flex h-9 w-5 justify-center rounded-full border-2 border-[var(--app-foreground)]/20 pt-1.5'>
          <span className='studio-scroll-dot h-1.5 w-1 rounded-full bg-[var(--app-primary)]' />
        </div>
      </div>
    </section>
  )
}
