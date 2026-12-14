'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, Package, Users } from 'lucide-react'
import { PRICING_PLANS } from '../pricing-calculator-config'
import { StatusPill, StoryProgress, StoryShell, useStoryLoop } from './StoryShell'

const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`

/**
 * Pricing hero story: a network grows (shipments and seats climb) and the
 * recommended plan steps up from Free to Enterprise. Figures come from the
 * same config the calculator uses, so the story never drifts from real prices.
 */
export default function PricingScaleStory() {
  const plans = PRICING_PLANS
  const { ref, step, cycle, reduce } = useStoryLoop(plans.length, 2300)
  const plan = plans[step]
  const maxShip = 8000

  return (
    <div ref={ref}>
      <StoryShell
        title='Plans that scale with your network'
        badge='INR plans'
        status={<StatusPill tone='blue'>Annual saves 10%</StatusPill>}
        footer={
          <>
            <StoryProgress count={plans.length} step={step} />
            <motion.div
              key={`${cycle}-${step}`}
              initial={reduce ? false : { opacity: 0, y: 12, rotateX: -30 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className='mt-4 flex min-h-[60px] items-start gap-3'>
              <span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--app-primary)] text-white shadow-lg shadow-blue-600/30'>
                <ArrowUpRight className='h-5 w-5' />
              </span>
              <div className='min-w-0'>
                <p className='text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--app-primary)]'>
                  Recommended · {plan.name}
                </p>
                <p className='mt-1 text-sm font-semibold leading-snug text-[var(--app-foreground)] sm:text-[15px]'>
                  {plan.description}
                </p>
              </div>
            </motion.div>
          </>
        }>
        <div className='grid gap-4 p-5 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]'>
          {/* live usage meters */}
          <div className='space-y-3'>
            <Meter
              icon={Package}
              label='Shipments / month'
              value={plan.isContactSales ? 'Unlimited' : plan.includedShipments.toLocaleString('en-IN')}
              pct={plan.isContactSales ? 100 : Math.max(6, (plan.includedShipments / maxShip) * 100)}
            />
            <Meter
              icon={Users}
              label='Included users'
              value={plan.isContactSales ? 'Custom' : String(plan.includedUsers)}
              pct={plan.isContactSales ? 100 : Math.max(6, (plan.includedUsers / 40) * 100)}
            />
            <div className='rounded-2xl border border-[var(--app-border)] bg-white/90 p-3.5'>
              <p className='text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--app-muted)]'>
                Monthly fee
              </p>
              <motion.p
                key={`fee-${cycle}-${step}`}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className='mt-1 text-2xl font-extrabold tracking-tight text-[var(--app-foreground)]'>
                {plan.startingFromLabel ?? (plan.monthlyFee === 0 ? 'Free' : inr(plan.monthlyFee))}
                {!plan.startingFromLabel && plan.monthlyFee > 0 ? (
                  <span className='text-sm font-semibold text-[var(--app-muted)]'> /mo</span>
                ) : null}
              </motion.p>
            </div>
          </div>

          {/* plan staircase */}
          <div className='flex h-[208px] items-end gap-2 rounded-2xl border border-[var(--app-border)] bg-white/70 px-3 pb-3 pt-4'>
            {plans.map((p, i) => {
              const active = i === step
              const reached = i <= step
              const h = 26 + i * 18
              return (
                <div key={p.id} className='flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5'>
                  <motion.div
                    className={`relative w-full rounded-t-xl ${
                      active
                        ? 'bg-gradient-to-t from-[var(--app-primary)] to-[#6493ea] shadow-[0_14px_30px_-12px_rgba(37,99,235,0.7)]'
                        : reached
                          ? 'bg-[var(--app-primary)]/25'
                          : 'bg-slate-200'
                    }`}
                    initial={false}
                    animate={{ height: `${h}%`, y: active ? -6 : 0 }}
                    transition={{ type: 'spring', stiffness: 160, damping: 18 }}>
                    {active ? (
                      <span className='absolute -top-2 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-amber-500 ring-2 ring-white' />
                    ) : null}
                  </motion.div>
                  <span
                    className={`truncate text-[11px] font-semibold ${
                      active ? 'text-[var(--app-primary)]' : 'text-[var(--app-muted)]'
                    }`}>
                    {p.name}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </StoryShell>
    </div>
  )
}

function Meter({
  icon: Icon,
  label,
  value,
  pct,
}: {
  icon: typeof Package
  label: string
  value: string
  pct: number
}) {
  return (
    <div className='rounded-2xl border border-[var(--app-border)] bg-white/90 p-3.5'>
      <div className='flex items-center justify-between gap-2'>
        <span className='inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--app-muted)]'>
          <Icon className='h-3.5 w-3.5 text-[var(--app-primary)]' />
          {label}
        </span>
        <span className='text-sm font-bold text-[var(--app-foreground)]'>{value}</span>
      </div>
      <div className='mt-2.5 h-2 overflow-hidden rounded-full bg-slate-200'>
        <motion.div
          className='h-full rounded-full bg-gradient-to-r from-[var(--app-primary)] via-[#6493ea] to-amber-500'
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  )
}
