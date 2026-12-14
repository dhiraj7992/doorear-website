'use client'

import { motion } from 'framer-motion'
import { BarChart3, Check, ClipboardList, KeyRound, Package, Receipt, Warehouse } from 'lucide-react'
import { StatusPill, StoryShell, useStoryLoop } from './StoryShell'

type Row = { k: string; v: string }
type Module = {
  icon: typeof Package
  name: string
  screen: string
  rows?: Row[]
  bars?: number[]
  note: string
}

const MODULES: Module[] = [
  {
    icon: Package,
    name: 'Booking',
    screen: 'New booking',
    rows: [
      { k: 'Destination PIN', v: '400001 · Serviceable' },
      { k: 'Weight / pieces', v: '2.4 kg · 1 pc' },
      { k: 'AWB', v: '29499 generated' },
    ],
    note: 'PIN checked against your location master before the AWB is issued.',
  },
  {
    icon: ClipboardList,
    name: 'Bags & manifests',
    screen: 'Manifest M-208',
    rows: [
      { k: 'Bag B-12', v: '18 shipments sealed' },
      { k: 'Bag B-13', v: '22 shipments sealed' },
      { k: 'Linehaul', v: 'DEL → BOM dispatched' },
    ],
    note: 'Bags, manifests and inward legs stay linked to every shipment.',
  },
  {
    icon: Warehouse,
    name: 'Hub operations',
    screen: 'Inward scan · BOM hub',
    rows: [
      { k: 'Expected', v: '40 shipments' },
      { k: 'Scanned', v: '40 · no short receipt' },
      { k: 'Delivery run', v: 'Rider assigned' },
    ],
    note: 'Hub heads see what arrived, what is missing and what goes out next.',
  },
  {
    icon: BarChart3,
    name: 'MIS & analytics',
    screen: 'Branch throughput',
    bars: [46, 72, 58, 88, 64, 94],
    note: 'Pipeline health, delays and branch throughput for daily standups.',
  },
  {
    icon: Receipt,
    name: 'Accounts & GST',
    screen: 'Invoice INV-1042',
    rows: [
      { k: 'Freight', v: '₹1,240.00' },
      { k: 'GST (18%)', v: '₹223.20' },
      { k: 'Total', v: '₹1,463.20' },
    ],
    note: 'GST-aware billing contexts per company and branch.',
  },
  {
    icon: KeyRound,
    name: 'Roles & access',
    screen: 'User · Hub supervisor',
    rows: [
      { k: 'Branches', v: 'Mumbai, Pune' },
      { k: 'Can book', v: 'Yes' },
      { k: 'Export financials', v: 'No' },
    ],
    note: 'Least-privilege roles so each user only sees their branches.',
  },
]

/** Features hero: a product console that walks through each module in turn. */
export default function ModuleConsoleStory() {
  const { ref, step, cycle, reduce } = useStoryLoop(MODULES.length, 2400)
  const m = MODULES[step]

  return (
    <div ref={ref}>
      <StoryShell
        title='Doorear workspace'
        badge='Product tour'
        status={<StatusPill tone='blue'>{step + 1} / {MODULES.length} modules</StatusPill>}>
        <div className='grid grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)]'>
          {/* sidebar */}
          <ul className='space-y-1 border-r border-[var(--app-border)] bg-[#0f172a] p-2.5'>
            {MODULES.map((mod, i) => {
              const Icon = mod.icon
              const active = i === step
              return (
                <li
                  key={mod.name}
                  className={`relative flex items-center gap-2 rounded-xl px-2.5 py-2 text-[11.5px] font-semibold transition-colors duration-300 ${
                    active ? 'text-white' : 'text-slate-400'
                  }`}>
                  {active ? (
                    <motion.span
                      layoutId='module-active'
                      className='absolute inset-0 rounded-xl bg-[var(--app-primary)] shadow-[0_10px_24px_-10px_rgba(37,99,235,0.9)]'
                      transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                    />
                  ) : null}
                  <Icon className='relative h-4 w-4 shrink-0' />
                  <span className='relative truncate'>{mod.name}</span>
                </li>
              )
            })}
          </ul>

          {/* screen */}
          <div className='flex min-h-[280px] flex-col p-4 [perspective:900px]'>
            <motion.div
              key={`${cycle}-${step}`}
              initial={reduce ? false : { opacity: 0, rotateY: -14, x: 24 }}
              animate={{ opacity: 1, rotateY: 0, x: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className='flex flex-1 flex-col'>
              <p className='text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--app-primary)]'>{m.name}</p>
              <p className='mt-1 text-base font-bold text-[var(--app-foreground)]'>{m.screen}</p>

              {m.rows ? (
                <ul className='mt-3 space-y-2'>
                  {m.rows.map((r, i) => (
                    <motion.li
                      key={r.k}
                      initial={reduce ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: reduce ? 0 : 0.25 + i * 0.35 }}
                      className='flex items-center justify-between gap-2 rounded-xl border border-[var(--app-border)] bg-white px-3 py-2'>
                      <span className='truncate text-[11.5px] text-[var(--app-muted)]'>{r.k}</span>
                      <span className='inline-flex shrink-0 items-center gap-1.5 text-[12px] font-semibold text-[var(--app-foreground)]'>
                        {r.v}
                        <motion.span
                          initial={reduce ? false : { scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: reduce ? 0 : 0.45 + i * 0.35, type: 'spring' }}
                          className='flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-white'>
                          <Check className='h-3 w-3' strokeWidth={3} />
                        </motion.span>
                      </span>
                    </motion.li>
                  ))}
                </ul>
              ) : null}

              {m.bars ? (
                <div className='mt-3 flex h-[132px] items-end gap-2 rounded-xl border border-[var(--app-border)] bg-white p-3'>
                  {m.bars.map((b, i) => (
                    <motion.span
                      key={i}
                      className='flex-1 rounded-t-md bg-gradient-to-t from-[var(--app-primary)] to-[#6493ea]'
                      initial={reduce ? false : { height: '0%' }}
                      animate={{ height: `${b}%` }}
                      transition={{ delay: reduce ? 0 : 0.2 + i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    />
                  ))}
                </div>
              ) : null}

              <p className='mt-auto pt-3 text-[12px] leading-snug text-[var(--app-muted)]'>{m.note}</p>
            </motion.div>
          </div>
        </div>
      </StoryShell>
    </div>
  )
}
