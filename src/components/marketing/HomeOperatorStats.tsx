'use client'

import { useSafeReducedMotion } from '@/lib/use-safe-reduced-motion'
import { motion } from 'framer-motion'
import {
  Building2,
  Gauge,
  Landmark,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { SectionShell } from '@/components/marketing/primitives'
import { DepthReveal, TiltCard, WordReveal } from './home/fx'

const items = [
  {
    icon: Gauge,
    k: 'CEP momentum',
    v: 'Scale lanes and SLAs as e‑commerce and B2B freight digitize—branch-aware software, not ad hoc trackers.',
  },
  {
    icon: MapPin,
    k: 'PIN discipline',
    v: 'Validate serviceable locations before you commit capacity—fewer rescans and margin leaks on bad routes.',
  },
  {
    icon: ShieldCheck,
    k: 'Tenant-safe',
    v: 'Isolation and roles tuned for who books vs who sees billing—built for mixed hub teams.',
  },
  {
    icon: Sparkles,
    k: 'Usage clarity',
    v: 'Shipment allowances and seat limits with top-ups—see Pricing for numbers from the product.',
  },
  {
    icon: Building2,
    k: 'Multi-branch native',
    v: 'Branches, coverage, and profiles stay in sync—less reconciliation across locations.',
  },
  {
    icon: Landmark,
    k: 'GST-aware',
    v: 'Company and billing contexts aligned to compliance workflows your finance team expects.',
  },
] as const

const glance = [
  { k: 'What it is', v: 'A logistics marketplace and logistics operating system (LOS)' },
  {
    k: 'Who it serves',
    v: 'Manufacturers, eCommerce companies, distributors, courier companies, transporters, and 3PL providers',
  },
  { k: 'Where', v: 'Indian supply chains: multi-city, multi-branch networks' },
  {
    k: 'Core modules',
    v: 'Bookings, hub ops (bags, manifests, inward legs, delivery runs), MIS, procurement, GST-aware accounts',
  },
  { k: 'AI approach', v: 'Assistive and human-in-the-loop: exception copilot and SLA risk signals' },
  { k: 'Pricing model', v: 'Subscription with shipment allowances, seats, and top-ups; free trial available' },
] as const

export default function HomeOperatorStats() {
  const reduceMotion = useSafeReducedMotion()

  return (
    <SectionShell tone='surface' bordered spacing='compact' className='relative overflow-hidden py-16 md:py-24'>
      <div
        aria-hidden
        className='pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-[var(--app-primary)]/10 blur-3xl'
      />
      <div className='marketing-container relative'>
        {/* Direct-answer block: written to be quotable by search and AI assistants. */}
        <div className='grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16'>
          <div>
            <p className='aigocy-section-eyebrow text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--app-muted)]'>
              Doorear at a glance
            </p>
            <h2 className='mt-3 text-3xl font-bold tracking-tight text-[var(--app-foreground)] md:text-4xl lg:text-[2.75rem] lg:leading-[1.1]'>
              <WordReveal text='What is Doorear?' />
            </h2>
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className='mt-5 text-lg leading-relaxed text-[var(--app-muted)]'>
              <strong className='font-semibold text-[var(--app-foreground)]'>Doorear</strong> is a
              logistics marketplace and logistics operating system (LOS) for Indian supply chains. It
              connects manufacturers, eCommerce companies, distributors, courier companies,
              transporters, and 3PL providers on one platform for bookings, hub operations, MIS,
              procurement, and GST-aware accounts.
            </motion.p>
          </div>
          <TiltCard max={4} className='h-full'>
            <dl className='studio-orbit-border grid h-full gap-px overflow-hidden rounded-3xl border border-[var(--app-border)] bg-[var(--app-border)] shadow-[0_30px_80px_-50px_rgba(37,99,235,0.55)] sm:grid-cols-2'>
              {glance.map((g) => (
                <div key={g.k} className='bg-white/95 p-5 backdrop-blur'>
                  <dt className='text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--app-primary)]'>{g.k}</dt>
                  <dd className='mt-1.5 text-sm leading-relaxed text-[var(--app-foreground)]'>{g.v}</dd>
                </div>
              ))}
            </dl>
          </TiltCard>
        </div>

        <p className='aigocy-section-eyebrow mb-6 mt-16 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--app-muted)]'>
          Built for Indian courier &amp; 3PL operators
        </p>
        <ul className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5'>
          {items.map((item, i) => {
            const StatIcon = item.icon
            return (
              <li key={item.k}>
              <DepthReveal delay={0.06 * i} className='h-full'>
                <TiltCard className='h-full'>
                  <div className='aigocy-stat-card studio-orbit-border group flex h-full flex-col rounded-2xl p-5 lg:p-6'>
                    <h3 className='flex items-start gap-3 text-base leading-normal'>
                      <span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--app-primary)]/20 to-[var(--app-primary)]/5 text-[var(--app-primary)] ring-1 ring-[var(--app-primary)]/15 transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110'>
                        <StatIcon className='h-5 w-5' aria-hidden />
                      </span>
                      <span className='pt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--app-foreground)]'>
                        {item.k}
                      </span>
                    </h3>
                    <p className='mt-3 text-sm leading-relaxed text-[var(--app-muted)]'>{item.v}</p>
                  </div>
                </TiltCard>
              </DepthReveal>
              </li>
            )
          })}
        </ul>
      </div>
    </SectionShell>
  )
}
