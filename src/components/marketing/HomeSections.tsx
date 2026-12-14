'use client'

import Link from 'next/link'
import { LinkButton } from '@/components/ui'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { useRef } from 'react'
import { DepthReveal, ParallaxY, TiltCard, WordReveal } from './home/fx'
import {
  ArrowRight,
  BarChart3,
  Boxes,
  CreditCard,
  GitBranch,
  LineChart,
  MapPinned,
  Radio,
  Truck,
} from 'lucide-react'
import { IconBadge, PremiumCard, ScrollReveal, SectionShell } from './primitives'
import { APP_SIGNUP_URL } from './site-config'

export function IndiaMarketSection() {
  return (
    <SectionShell tone='card' bordered spacing='default' divider>
      <div className='marketing-container'>
        <div className='grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20'>
          <ScrollReveal>
            <p className='aigocy-section-eyebrow text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--app-muted)]'>
              India logistics context
            </p>
            <h2 className='mt-3 text-3xl font-bold tracking-tight text-[var(--app-foreground)] md:text-4xl lg:text-[2.75rem] lg:leading-[1.12]'>
              <WordReveal text='Built for branch-heavy courier & 3PL realities' />
            </h2>
            <p className='mt-5 text-base leading-relaxed text-[var(--app-muted)] md:text-lg'>
              India&apos;s courier, express and parcel segment is expanding as
              e‑commerce and B2B freight digitize. Networks compete on lane
              coverage, SLA adherence, and cost per shipment—yet many mid-market
              operators still juggle AWBs in spreadsheets, disconnected WhatsApp
              threads, and legacy billing tools. Doorear aligns{' '}
              <strong className='font-semibold text-[var(--app-foreground)]'>
                bookings, hub execution, MIS, and finance artifacts
              </strong>{' '}
              so leadership sees one operational truth.
            </p>
            <p className='mt-4 text-base leading-relaxed text-[var(--app-muted)]'>
              GST registration, PIN-level serviceability, and multi-city hubs are
              not edge cases—they are the default. Doorear reflects branch
              hierarchy, validates coverage before you book, and keeps
              subscription usage (shipments, seats, top-ups) transparent inside the
              product.
            </p>
            <Link
              href='/solutions'
              className='mt-6 inline-flex items-center gap-1 text-sm font-semibold text-[var(--app-primary)] transition hover:gap-2 hover:underline'>
              See who we serve
              <ArrowRight className='h-4 w-4' />
            </Link>
          </ScrollReveal>
          <ParallaxY distance={40} className='grid gap-4 sm:grid-cols-2'>
            {[
              {
                icon: LineChart,
                title: 'Growth & pressure on SLAs',
                text: 'Volumes and customer expectations push networks to instrument first-mile → last-mile handoffs—not just track a single AWB in isolation.',
              },
              {
                icon: MapPinned,
                title: 'Coverage as a moat',
                text: 'PIN masters and route discipline protect margin; booking validation reduces rescans and emergency linehaul spend.',
              },
              {
                icon: CreditCard,
                title: 'Finance wants alignment',
                text: 'Controllers need invoices and vouchers tied to operational activity—not monthly reconciliation fire drills.',
              },
              {
                icon: Radio,
                title: 'Visibility beats heroics',
                text: 'Dashboards for OFD, delays, and branch throughput beat status meetings that start with “let me check the sheet.”',
              },
            ].map((card, i) => {
              const Icon = card.icon
              return (
                <DepthReveal key={card.title} delay={0.08 * i} className={i % 2 === 1 ? 'sm:translate-y-8' : ''}>
                  <TiltCard className='h-full'>
                    <PremiumCard as='div' glass hoverLift={false} className='studio-orbit-border h-full p-6'>
                      <IconBadge icon={Icon} size='sm' />
                      <h3 className='mt-4 text-base font-semibold leading-snug text-[var(--app-foreground)]'>
                        {card.title}
                      </h3>
                      <p className='mt-2 text-sm leading-relaxed text-[var(--app-muted)]'>
                        {card.text}
                      </p>
                    </PremiumCard>
                  </TiltCard>
                </DepthReveal>
              )
            })}
          </ParallaxY>
        </div>
      </div>
    </SectionShell>
  )
}

const steps = [
  {
    n: '01',
    title: 'Book & validate',
    icon: Boxes,
    body: 'Create forward bookings and AWB-style orders against your serviceable PIN / location master—stop bad routes before they consume capacity.',
  },
  {
    n: '02',
    title: 'Execute network handoffs',
    icon: Truck,
    body: 'Run bags, manifests, inward legs, and delivery runs so supervisors see where consignments sit from first mile to POD.',
  },
  {
    n: '03',
    title: 'Measure & improve',
    icon: BarChart3,
    body: 'Use operational MIS for pipeline health and delays; add sales & purchase analytics when your org enables those modules.',
  },
  {
    n: '04',
    title: 'Govern access & billing',
    icon: GitBranch,
    body: 'Branch-scoped users, granular roles, subscription allowances, and optional offline finance coordination—aligned to how Indian enterprises buy.',
  },
]

export function WorkflowSection() {
  const reduceMotion = useReducedMotion()
  const trackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start 85%', 'end 55%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.3 })
  return (
    <SectionShell spacing='default' className='relative overflow-hidden'>
      <div className='marketing-container'>
        <ScrollReveal className='mx-auto max-w-2xl text-center'>
          <p className='aigocy-section-eyebrow text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--app-muted)]'>
            End-to-end flow
          </p>
          <h2 className='mt-3 text-3xl font-bold tracking-tight text-[var(--app-foreground)] md:text-4xl lg:text-[2.75rem] lg:leading-[1.12]'>
            <WordReveal text='From booking intent to proof of delivery' />
          </h2>
          <p className='mt-4 text-base text-[var(--app-muted)] md:text-lg'>
            Doorear connects operational steps your teams already perform—now with
            a single audit trail, fewer manual exports, and permissions that match
            responsibility.
          </p>
        </ScrollReveal>
        <div ref={trackRef} className='relative mt-16'>
          {/* Scroll-drawn route line connecting the steps */}
          <div
            className='pointer-events-none absolute left-[6%] right-[6%] top-[3.25rem] hidden h-[3px] rounded-full bg-[var(--app-border)] lg:block'
            aria-hidden>
            <motion.div
              style={reduceMotion ? undefined : { scaleX: progress }}
              className='h-full origin-left rounded-full bg-gradient-to-r from-[var(--app-primary)] via-[#6493ea] to-amber-500 shadow-[0_0_16px_rgba(37,99,235,0.5)]'
            />
          </div>
          <ol className='grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-5'>
            {steps.map((s, i) => {
              const Icon = s.icon
              return (
                <li key={s.n}>
                  <DepthReveal delay={0.12 * i} className='h-full'>
                    <TiltCard className='h-full'>
                      <PremiumCard as='div' hoverLift={false} className='studio-orbit-border relative h-full p-6 lg:p-7'>
                        <div className='flex items-center justify-between'>
                          <span className='relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--app-primary)] to-[#6493ea] text-white shadow-lg shadow-blue-600/30'>
                            <Icon className='h-5 w-5' aria-hidden />
                          </span>
                          <span
                            aria-hidden
                            className='text-5xl font-extrabold tabular-nums text-transparent [-webkit-text-stroke:1.5px_rgba(37,99,235,0.28)]'>
                            {s.n}
                          </span>
                        </div>
                        <h3 className='mt-5 text-lg font-semibold leading-snug text-[var(--app-foreground)]'>
                          <span className='sr-only'>Step {s.n}: </span>
                          {s.title}
                        </h3>
                        <p className='mt-2 text-sm leading-relaxed text-[var(--app-muted)]'>
                          {s.body}
                        </p>
                      </PremiumCard>
                    </TiltCard>
                  </DepthReveal>
                </li>
              )
            })}
          </ol>
        </div>
        <ScrollReveal className='mt-14 flex flex-wrap justify-center gap-4' delay={0.1}>
          <LinkButton
            href={APP_SIGNUP_URL}
            variant='primary'
            size='sectionWide'>
            Get Started
          </LinkButton>
          <LinkButton
            href='/pricing'
            variant='secondary'
            size='sectionWide'
            secondaryTone='surface'>
            View plans &amp; limits
          </LinkButton>
        </ScrollReveal>
      </div>
    </SectionShell>
  )
}
