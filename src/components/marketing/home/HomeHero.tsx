'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Bot, CheckCircle2, PackageCheck, Sparkle, Sparkles } from 'lucide-react'
import dynamic from 'next/dynamic'
import { useCallback, useEffect, useRef, useState } from 'react'
import { LinkButton } from '@/components/ui'
import { trackEvent } from '@/lib/analytics'
import { useSafeReducedMotion } from '@/lib/use-safe-reduced-motion'
import { APP_SIGNUP_URL } from '../site-config'
import HeroLogisticsStory from './HeroLogisticsStory'
import HeroSketch from './HeroSketch'
import { STORY, STORY_LAST, stageOf } from './hero-story'

/**
 * Homepage hero + scroll story.
 * Desktop (lg, motion allowed): the hero pins while the visitor scrolls and a
 * realistic 3D parcel moves through Booked → Origin hub → Linehaul →
 * Destination hub → Delivered, with the copy, background and sketch changing
 * per chapter. A pre-rendered poster shows until the 3D chunk loads (on first
 * interaction), so first paint stays light.
 * Mobile / reduced motion: the classic hero with the SVG journey card.
 */

const ParcelStoryScene = dynamic(() => import('./ParcelStoryScene'), { ssr: false })

const ease = [0.16, 1, 0.3, 1] as const

const chips = [
  { icon: Bot, label: 'AI exception copilot', color: 'text-[var(--app-primary)]' },
  { icon: Sparkle, label: 'SLA risk signals', color: 'text-amber-600' },
  { icon: PackageCheck, label: 'Stage-aware audit trail', color: 'text-emerald-600' },
]

function canUse3D() {
  if (!window.matchMedia('(min-width: 1024px)').matches) return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    const c = document.createElement('canvas')
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

const clamp01 = (x: number) => Math.max(0, Math.min(1, x))

export default function HomeHero() {
  const reduce = useSafeReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef(0)
  const heroCopyRef = useRef<HTMLDivElement>(null)
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([])
  const bgRefs = useRef<(HTMLDivElement | null)[]>([])
  const [chapter, setChapter] = useState(0)
  const [want3D, setWant3D] = useState(false)
  const [ready, setReady] = useState(false)
  const [inView, setInView] = useState(true)

  // Scroll → staged chapter value. Styles are written directly to avoid re-renders.
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const sec = sectionRef.current
      const sticky = stickyRef.current
      if (!sec || !sticky) return
      const range = sec.offsetHeight - sticky.offsetHeight
      if (range < 40) {
        stageRef.current = 0
        return
      }
      const raw = clamp01(-sec.getBoundingClientRect().top / range) * STORY_LAST
      const s = stageOf(raw)
      stageRef.current = s
      const hero = heroCopyRef.current
      if (hero) {
        const k = clamp01(1 - s * 2.2)
        hero.style.opacity = String(k)
        hero.style.transform = `translate3d(0, ${(-40 * (1 - k)).toFixed(1)}px, 0)`
        hero.style.pointerEvents = k > 0.5 ? 'auto' : 'none'
      }
      chapterRefs.current.forEach((el, i) => {
        if (!el) return
        const k = clamp01(1 - Math.abs(s - i) * 2.2)
        el.style.opacity = String(k)
        el.style.transform = `translate3d(0, ${((s - i) * -36).toFixed(1)}px, 0) translateY(-50%)`
        el.style.visibility = k > 0.01 ? 'visible' : 'hidden'
      })
      bgRefs.current.forEach((el, i) => {
        if (el) el.style.opacity = String(clamp01(1 - Math.abs(s - i)))
      })
      setChapter(Math.round(s))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  // Load the 3D chunk on first interaction (or after a quiet period).
  useEffect(() => {
    if (!canUse3D()) return
    let done = false
    const events = ['pointermove', 'pointerdown', 'wheel', 'scroll', 'keydown', 'touchstart'] as const
    const start = () => {
      if (done) return
      done = true
      cleanup()
      setWant3D(true)
    }
    const timer = window.setTimeout(start, 9000)
    const cleanup = () => {
      window.clearTimeout(timer)
      events.forEach((e) => window.removeEventListener(e, start))
    }
    events.forEach((e) => window.addEventListener(e, start, { passive: true, once: true }))
    return cleanup
  }, [])

  // Pause rendering when the story is off-screen.
  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const onReady = useCallback(() => {
    window.setTimeout(() => setReady(true), 300)
  }, [])

  const goTo = (i: number) => {
    const sec = sectionRef.current
    const sticky = stickyRef.current
    if (!sec || !sticky) return
    const range = sec.offsetHeight - sticky.offsetHeight
    const top = sec.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + (Math.min(STORY_LAST, i + 0.05) / STORY_LAST) * range, behavior: 'smooth' })
  }

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18, filter: 'blur(6px)' },
          animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
          transition: { duration: 0.8, delay, ease },
        }

  const current = STORY[chapter]
  const dark = Boolean(current.dark)

  return (
    <section
      ref={sectionRef}
      aria-labelledby='home-hero-title'
      className='studio-hero relative isolate border-b border-[var(--app-border)]/60 py-0 lg:motion-safe:h-[420vh]'>
      <div
        ref={stickyRef}
        className='relative overflow-hidden lg:motion-safe:sticky lg:motion-safe:top-[70px] lg:motion-safe:h-[calc(100svh-70px)]'>
        {/* Ambient layers (chapter 0) */}
        <div ref={(el) => void (bgRefs.current[0] = el)} aria-hidden className='pointer-events-none absolute inset-0 -z-10'>
          <div className='studio-aurora absolute inset-0' />
          <div className='studio-floor absolute inset-x-0 bottom-0 h-[46%]'>
            <div className='studio-floor-grid' />
          </div>
          <div className='studio-noise absolute inset-0' />
        </div>
        {/* Chapter backgrounds + sketches (desktop story only) */}
        {STORY.map((c, i) =>
          i === 0 ? null : (
            <div
              key={c.key}
              ref={(el) => void (bgRefs.current[i] = el)}
              aria-hidden
              style={{ opacity: 0, background: c.bg }}
              className='pointer-events-none absolute inset-0 -z-10 hidden lg:motion-safe:block'>
              <HeroSketch kind={c.key} dark={c.dark} />
            </div>
          ),
        )}

        {/* 3D stage: poster first, live scene cross-fades in */}
        <div aria-hidden className='pointer-events-none absolute inset-y-0 right-0 hidden w-[60%] [mask-image:linear-gradient(to_right,transparent,black_18%)] lg:motion-safe:block'>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src='/images/hero/parcel-hero.webp'
            alt=''
            width={1400}
            height={1000}
            decoding='async'
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${ready ? 'opacity-0' : 'opacity-100'}`}
          />
          {want3D ? (
            <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}>
              <ParcelStoryScene stageRef={stageRef} active={inView} onReady={onReady} />
            </div>
          ) : null}
        </div>

        <div className='marketing-container relative grid h-full items-center content-center gap-8 pb-10 pt-6 md:pb-12 md:pt-8 lg:min-h-[min(calc(100svh-70px),52rem)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10 lg:pb-12 lg:pt-8 xl:gap-14 [@media(min-width:1024px)_and_(max-height:760px)]:pb-8 [@media(min-width:1024px)_and_(max-height:760px)]:pt-5'>
          <div className='relative min-w-0'>
            <div ref={heroCopyRef} className='relative z-10 flex max-w-2xl flex-col will-change-transform'>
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

              <p className='mt-4 max-w-xl text-base leading-relaxed text-[var(--app-muted)] md:text-[17px] md:leading-[1.6] [@media(min-width:1280px)_and_(min-height:880px)]:text-lg [@media(min-width:1024px)_and_(max-height:760px)]:text-[15px]'>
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
            </div>

            {/* Story chapters (desktop scroll story) */}
            {STORY.map((c, i) =>
              i === 0 ? null : (
                <div
                  key={c.key}
                  ref={(el) => void (chapterRefs.current[i] = el)}
                  style={{ opacity: 0, visibility: 'hidden' }}
                  className='absolute left-0 top-1/2 hidden max-w-md will-change-transform lg:motion-safe:block xl:max-w-lg'>
                  <p
                    className={`text-xs font-bold uppercase tracking-[0.2em] ${c.dark ? 'text-amber-400' : 'text-[var(--app-primary)]'}`}>
                    {c.step} · {c.label}
                  </p>
                  <h2
                    className={`mt-3 text-[2.4rem] font-extrabold leading-[1.08] tracking-[-0.025em] xl:text-[2.75rem] ${
                      c.dark ? 'text-white' : 'text-[var(--app-foreground)]'
                    }`}>
                    {c.title}
                  </h2>
                  <p className={`mt-4 text-[17px] leading-[1.65] ${c.dark ? 'text-slate-300' : 'text-[var(--app-muted)]'}`}>{c.body}</p>
                  <p
                    className={`mt-6 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold ${
                      c.dark ? 'bg-white/10 text-white ring-1 ring-white/15' : 'bg-white/80 text-[var(--app-foreground)] ring-1 ring-[var(--app-border)]'
                    }`}>
                    {c.ai ? <Bot className='h-4 w-4 text-amber-400' aria-hidden /> : <CheckCircle2 className='h-4 w-4 text-emerald-600' aria-hidden />}
                    Doorear · {c.tag}
                  </p>
                </div>
              ),
            )}
          </div>

          {/* Mobile and reduced motion: the SVG journey card. Desktop: the 3D stage sits behind. */}
          <div aria-hidden className='relative w-full lg:motion-safe:invisible'>
            <div className='relative mx-auto w-full max-w-[580px] [@media(min-width:1280px)_and_(min-height:880px)]:max-w-[620px] [@media(min-width:1024px)_and_(max-height:760px)]:max-w-[500px]'>
              <div className='lg:motion-safe:hidden'>
                <HeroLogisticsStory />
              </div>
            </div>
          </div>
        </div>

        {/* What Doorear did at this stop (desktop story) */}
        <div
          aria-live='polite'
          className={`pointer-events-none absolute bottom-6 right-[calc(30%-170px)] z-10 hidden w-[340px] rounded-2xl p-4 backdrop-blur-xl transition-colors duration-500 lg:motion-safe:block ${
            dark ? 'bg-white/10 ring-1 ring-white/15' : 'bg-white/80 shadow-[0_20px_50px_-30px_rgba(15,23,42,0.5)] ring-1 ring-[var(--app-border)]'
          }`}>
          <p className={`text-[10px] font-bold uppercase tracking-[0.16em] ${dark ? 'text-amber-400' : 'text-[var(--app-primary)]'}`}>
            {current.step} · {current.label} · {current.tag}
          </p>
          <p className={`mt-1.5 text-sm font-semibold leading-snug ${dark ? 'text-white' : 'text-[var(--app-foreground)]'}`}>{current.action}</p>
        </div>

        {/* Chapter rail */}
        <nav
          aria-label='Shipment journey'
          className='absolute right-5 top-1/2 z-10 hidden -translate-y-1/2 flex-col gap-3 lg:motion-safe:flex xl:right-8'>
          {STORY.map((c, i) => (
            <button
              key={c.key}
              type='button'
              onClick={() => goTo(i)}
              className='group flex items-center justify-end gap-2.5'
              aria-current={i === chapter ? 'step' : undefined}>
              <span
                className={`text-[11px] font-semibold opacity-0 transition group-hover:opacity-100 ${
                  dark ? 'text-slate-300' : 'text-[var(--app-muted)]'
                } ${i === chapter ? 'opacity-100' : ''}`}>
                {c.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  i === chapter
                    ? 'h-6 w-1.5 bg-[var(--app-primary)]'
                    : `h-1.5 w-1.5 ${dark ? 'bg-white/40' : 'bg-slate-300'} group-hover:bg-[var(--app-primary)]`
                }`}
              />
            </button>
          ))}
        </nav>

        {/* Scroll cue */}
        <div
          aria-hidden
          className={`pointer-events-none absolute bottom-4 left-1/2 hidden -translate-x-1/2 transition-opacity xl:block ${chapter === 0 ? 'opacity-100' : 'opacity-0'}`}>
          <div className='flex h-9 w-5 justify-center rounded-full border-2 border-[var(--app-foreground)]/20 pt-1.5'>
            <span className='studio-scroll-dot h-1.5 w-1 rounded-full bg-[var(--app-primary)]' />
          </div>
        </div>
      </div>
    </section>
  )
}
