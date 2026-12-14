'use client'

import Image from 'next/image'
import {
  motion,
  useMotionValue,
  useReducedMotion,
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
  TrendingUp,
} from 'lucide-react'
import { useRef } from 'react'
import { LinkButton } from '@/components/ui'
import { trackEvent } from '@/lib/analytics'
import { APP_SIGNUP_URL } from '../site-config'
import NetworkGlobe from './NetworkGlobe'

const ease = [0.16, 1, 0.3, 1] as const

const chips = [
  { icon: Bot, label: 'AI exception copilot', color: 'text-[var(--app-primary)]' },
  { icon: Sparkle, label: 'SLA risk signals', color: 'text-amber-600' },
  { icon: PackageCheck, label: 'Stage-aware audit trail', color: 'text-emerald-600' },
]

export default function HomeHero() {
  const reduce = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)

  // Scroll: the 3D stage flattens and recedes as the hero leaves the viewport.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const stageRotX = useTransform(scrollYProgress, [0, 1], [6, 0])
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60])
  const globeScale = useTransform(scrollYProgress, [0, 1], [1, 1.25])

  // Pointer: the stage tilts toward the cursor.
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const tiltY = useSpring(useTransform(px, [-1, 1], [-14, 6]), { stiffness: 90, damping: 18 })
  const tiltX = useSpring(useTransform(py, [-1, 1], [6, -6]), { stiffness: 90, damping: 18 })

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
      className='studio-hero relative isolate overflow-hidden border-b border-[var(--app-border)]/60'>
      {/* Ambient layers */}
      <div aria-hidden className='studio-aurora pointer-events-none absolute inset-0 -z-10' />
      <div aria-hidden className='studio-floor pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[46%]'>
        <div className='studio-floor-grid' />
      </div>
      <div aria-hidden className='studio-noise pointer-events-none absolute inset-0 -z-10' />

      <div className='marketing-container relative grid items-center gap-10 pb-16 pt-12 md:pb-20 md:pt-16 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-6 lg:py-10'>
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
            className='mt-5 text-[2.3rem] font-extrabold leading-[1.05] tracking-[-0.03em] text-[var(--app-foreground)] sm:text-5xl md:text-[3.25rem] lg:text-[3.35rem] xl:text-[3.75rem]'>
            Logistics management software for{' '}
            <span className='studio-gradient-text'>courier &amp; 3PL networks</span>
          </h1>

          <p
            className='mt-6 max-w-xl text-lg leading-relaxed text-[var(--app-muted)] md:text-xl md:leading-[1.6]'>
            Doorear is a logistics marketplace and operating system—book and track shipments,
            coordinate hubs and delivery runs, and read MIS the way dispatchers work, with
            assistive AI for risk, exceptions, and branch-aware decisions.
          </p>

          <motion.ul {...fade(0.2)} className='mt-7 flex flex-wrap items-center gap-2.5' aria-label='Highlights'>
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

          <motion.div {...fade(0.28)} className='mt-8 flex flex-wrap items-center gap-3'>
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

          <motion.p {...fade(0.36)} className='mt-6 flex items-center gap-2 text-xs font-medium text-[var(--app-muted)]'>
            <CheckCircle2 className='h-4 w-4 text-emerald-600' aria-hidden />
            Free trial available · Built for multi-branch courier &amp; 3PL teams in India
          </motion.p>
        </motion.div>

        {/* 3D stage — decorative; the same facts are stated in text on the page. */}
        <div aria-hidden className='relative h-[420px] w-full sm:h-[500px] lg:h-[600px]'>
          <motion.div
            style={reduce ? undefined : { scale: globeScale }}
            className='absolute inset-[-8%] lg:-inset-x-[14%] lg:-inset-y-[12%]'>
            <NetworkGlobe className='h-full w-full' centerX={0.56} centerY={0.42} radius={0.44} />
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, rotateX: 28, rotateY: -30, y: 60 }}
            animate={{ opacity: 1, rotateX: 0, rotateY: 0, y: 0 }}
            transition={{ duration: 1.3, delay: 0.15, ease }}
            className='absolute inset-0 flex items-center justify-center [perspective:1400px]'>
            <motion.div
              style={
                reduce
                  ? undefined
                  : { rotateX: stageRotX, y: stageY, transformStyle: 'preserve-3d' }
              }
              className='relative w-[84%] max-w-[500px] translate-y-16 lg:-translate-x-6 lg:translate-y-32'>
              <motion.div
                style={reduce ? undefined : { rotateY: tiltY, rotateX: tiltX, transformStyle: 'preserve-3d' }}
                className='relative'>
                {/* Product window */}
                <div className='studio-window relative overflow-hidden rounded-2xl border border-white/70 bg-white/90 shadow-[0_50px_100px_-30px_rgba(15,23,42,0.45),0_30px_60px_-40px_rgba(37,99,235,0.6)] backdrop-blur-xl'>
                  <div className='flex items-center gap-2 border-b border-[var(--app-border)] bg-white/80 px-4 py-2.5'>
                    <span className='h-2.5 w-2.5 rounded-full bg-red-400' />
                    <span className='h-2.5 w-2.5 rounded-full bg-amber-400' />
                    <span className='h-2.5 w-2.5 rounded-full bg-emerald-400' />
                    <span className='ml-3 truncate rounded-md bg-[var(--app-surface)] px-3 py-1 text-[10px] font-medium text-[var(--app-muted)]'>
                      app.doorear.com — Operations analytics
                    </span>
                  </div>
                  <Image
                    src='/images/insights/MIS_report.png'
                    alt=''
                    width={1913}
                    height={930}
                    priority
                    sizes='(min-width: 1024px) 560px, 92vw'
                    className='block h-auto w-full'
                  />
                  <div className='studio-scanline pointer-events-none absolute inset-0' />
                </div>

                {/* Floating depth cards */}
                <div
                  style={{ transform: 'translateZ(90px)' }}
                  className='studio-float-a absolute -left-6 -top-10 w-44 rounded-2xl border border-white/70 bg-white/90 p-3.5 shadow-[0_24px_50px_-24px_rgba(15,23,42,0.5)] backdrop-blur-xl sm:-left-12'>
                  <p className='text-[10px] font-bold uppercase tracking-wider text-[var(--app-muted)]'>OFD progress</p>
                  <p className='mt-1 flex items-baseline gap-1.5 text-2xl font-bold tabular-nums text-emerald-700'>
                    84%
                    <TrendingUp className='h-4 w-4' />
                  </p>
                  <div className='mt-2 h-1.5 overflow-hidden rounded-full bg-emerald-100'>
                    <div className='studio-bar h-full w-[84%] rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400' />
                  </div>
                  <p className='mt-1.5 text-[10px] text-[var(--app-muted)]'>DEL hub · 24h</p>
                </div>

                <div
                  style={{ transform: 'translateZ(130px)' }}
                  className='studio-float-b absolute -right-4 bottom-[18%] w-52 rounded-2xl border border-white/10 bg-[#0f172a]/95 p-3.5 text-white shadow-[0_30px_60px_-24px_rgba(15,23,42,0.8)] sm:-right-10'>
                  <p className='flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#93b4f5]'>
                    <Bot className='h-3.5 w-3.5' /> AI digest
                  </p>
                  <p className='mt-1.5 text-sm font-semibold leading-snug'>3 at-risk lanes · BOM inward lag</p>
                  <p className='mt-1 text-[11px] text-amber-300'>Prioritize inward scans →</p>
                </div>

                <div
                  style={{ transform: 'translateZ(70px)' }}
                  className='studio-float-c absolute -bottom-6 left-[8%] flex items-center gap-2 rounded-full border border-white/70 bg-white/95 px-3.5 py-2 text-xs font-semibold text-[var(--app-foreground)] shadow-[0_20px_40px_-20px_rgba(15,23,42,0.5)]'>
                  <MapPin className='h-4 w-4 text-[var(--app-primary)]' />
                  PIN validated · 110001
                  <CheckCircle2 className='h-4 w-4 text-emerald-600' />
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <div aria-hidden className='pointer-events-none absolute bottom-5 left-1/2 hidden -translate-x-1/2 lg:block'>
        <div className='flex h-9 w-5 justify-center rounded-full border-2 border-[var(--app-foreground)]/20 pt-1.5'>
          <span className='studio-scroll-dot h-1.5 w-1 rounded-full bg-[var(--app-primary)]' />
        </div>
      </div>
    </section>
  )
}
