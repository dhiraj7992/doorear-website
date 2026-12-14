'use client'

import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { BarChart3, ShieldCheck, Truck, TrendingUp } from 'lucide-react'
import { useRef, useState } from 'react'
import { SectionShell } from '../primitives'
import { WordReveal } from './fx'

const screens = [
  {
    id: 'shipments',
    label: 'Shipments',
    icon: Truck,
    title: 'Forward shipments, bags & manifests',
    body: 'Book orders, group AWBs into bags, and move work across hubs without losing operational context.',
    src: '/images/insights/Hub_operations.png',
    alt: 'Doorear forward shipments screen listing AWBs with booking branch, route, shipper, consignee, and payment mode',
    w: 1918,
    h: 927,
  },
  {
    id: 'mis',
    label: 'Operations MIS',
    icon: BarChart3,
    title: 'Operational MIS for hub throughput',
    body: 'Bookings, manifests, received, out-for-delivery, and deliveries in one view tuned for daily standups.',
    src: '/images/insights/MIS_report.png',
    alt: 'Doorear operations analytics screen with operational MIS tabs for bookings, manifests, received, out for delivery, and deliveries',
    w: 1913,
    h: 930,
  },
  {
    id: 'sales',
    label: 'Sales analytics',
    icon: TrendingUp,
    title: 'Commercial analytics next to operations',
    body: 'Revenue by product, client, and location, aligned to how revenue teams review the business.',
    src: '/images/insights/Sales_analytics.png',
    alt: 'Doorear sales analytics screen showing product revenue, average realization per kg, and hubs by product load',
    w: 1915,
    h: 942,
  },
  {
    id: 'access',
    label: 'User & access',
    icon: ShieldCheck,
    title: 'Roles, permissions & branch scope',
    body: 'Decide who can see and change data across your tenant, with role binding and primary-site scope.',
    src: '/images/insights/User_access.png',
    alt: 'Doorear user and access screen listing users with roles, primary site, MFA status, and permissions',
    w: 1917,
    h: 942,
  },
] as const

export default function HomeProductShowcase() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const stageRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ['start end', 'center center'] })
  const rotateX = useTransform(scrollYProgress, [0, 1], [32, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1])
  const y = useTransform(scrollYProgress, [0, 1], [80, 0])
  const screen = screens[active]

  return (
    <SectionShell tone='card' bordered spacing='default' className='relative overflow-hidden' aria-labelledby='product-showcase-title'>
      <div aria-hidden className='pointer-events-none absolute left-1/2 top-1/3 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[var(--app-primary)]/10 blur-3xl' />
      <div className='marketing-container relative'>
        <div className='mx-auto max-w-3xl text-center'>
          <p className='aigocy-section-eyebrow text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--app-muted)]'>
            Inside the product
          </p>
          <h2 id='product-showcase-title' className='mt-3 text-3xl font-bold tracking-tight text-[var(--app-foreground)] md:text-4xl lg:text-[2.75rem] lg:leading-[1.12]'>
            <WordReveal text='One operator workspace, from booking to MIS' />
          </h2>
          <p className='mt-4 text-base text-[var(--app-muted)] md:text-lg'>
            Real in-app screenshots, not mock-ups. See more on{' '}
            <Link href='/features' className='font-semibold text-[var(--app-primary)] hover:underline'>Features</Link>,
            hub execution on{' '}
            <Link href='/solutions' className='font-semibold text-[var(--app-primary)] hover:underline'>Solutions</Link>,
            and plans on{' '}
            <Link href='/pricing' className='font-semibold text-[var(--app-primary)] hover:underline'>Pricing</Link>.
          </p>
        </div>

        <div role='tablist' aria-label='Product screens' className='mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-2'>
          {screens.map((s, i) => {
            const Icon = s.icon
            const selected = i === active
            return (
              <button
                key={s.id}
                role='tab'
                type='button'
                id={`tab-${s.id}`}
                aria-selected={selected}
                aria-controls='product-showcase-panel'
                onClick={() => setActive(i)}
                className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                  selected
                    ? 'text-white'
                    : 'border border-[var(--app-border)] bg-white/80 text-[var(--app-foreground)] hover:border-[var(--app-primary)]/30'
                }`}>
                {selected ? (
                  <motion.span
                    layoutId='showcase-pill'
                    className='absolute inset-0 rounded-full bg-gradient-to-r from-[var(--app-primary)] to-[#6493ea] shadow-lg shadow-blue-600/30'
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <Icon className='relative h-4 w-4' aria-hidden />
                <span className='relative'>{s.label}</span>
              </button>
            )
          })}
        </div>

        <div ref={stageRef} className='mt-10 [perspective:1600px]'>
          <motion.div
            style={reduce ? undefined : { rotateX, scale, y, transformOrigin: '50% 100%' }}
            className='relative mx-auto max-w-5xl'>
            <div
              id='product-showcase-panel'
              role='tabpanel'
              aria-labelledby={`tab-${screen.id}`}
              className='overflow-hidden rounded-[1.4rem] border border-[var(--app-border)] bg-white shadow-[0_60px_120px_-50px_rgba(15,23,42,0.55),0_40px_80px_-60px_rgba(37,99,235,0.7)]'>
              <div className='flex items-center gap-2 border-b border-[var(--app-border)] bg-[var(--app-surface)] px-4 py-2.5'>
                <span className='h-2.5 w-2.5 rounded-full bg-red-400' />
                <span className='h-2.5 w-2.5 rounded-full bg-amber-400' />
                <span className='h-2.5 w-2.5 rounded-full bg-emerald-400' />
                <span className='ml-3 truncate text-[11px] font-medium text-[var(--app-muted)]'>app.doorear.com — {screen.label}</span>
              </div>
              <div className='relative aspect-[1915/930] [perspective:1400px]'>
                <AnimatePresence mode='popLayout' initial={false}>
                  <motion.div
                    key={screen.id}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, rotateY: -18, x: 60, scale: 0.96 }}
                    animate={{ opacity: 1, rotateY: 0, x: 0, scale: 1 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, rotateY: 18, x: -60, scale: 0.96 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className='absolute inset-0'>
                    <Image
                      src={screen.src}
                      alt={screen.alt}
                      width={screen.w}
                      height={screen.h}
                      sizes='(min-width: 1024px) 1024px, 100vw'
                      className='h-full w-full object-cover object-top'
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <AnimatePresence mode='wait' initial={false}>
              <motion.div
                key={screen.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                style={{ transform: 'translateZ(60px)' }}
                className='absolute -bottom-8 left-4 right-4 mx-auto max-w-md rounded-2xl border border-white/10 bg-[#0f172a]/95 p-5 text-white shadow-2xl backdrop-blur md:left-auto md:right-8'>
                <h3 className='text-base font-semibold text-white'>{screen.title}</h3>
                <p className='mt-1.5 text-sm leading-relaxed text-white/70'>{screen.body}</p>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
        <div className='h-10' />
      </div>
    </SectionShell>
  )
}
