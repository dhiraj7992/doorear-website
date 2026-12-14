import Link from 'next/link'
import CTABlock from '@/components/marketing/CTABlock'
import MarketingPageHero from '@/components/marketing/MarketingPageHero'
import CompareStory from '@/components/marketing/stories/CompareStory'
import FAQSection from '@/components/marketing/FAQSection'
import { ScrollReveal, SectionShell } from '@/components/marketing/primitives'
import type { ComparePage } from '@/lib/compare-pages'

export default function ComparePageView({ page }: { page: ComparePage }) {
  return (
    <>
      <MarketingPageHero
        eyebrow='Resources · Compare'
        title={page.h1}
        description={page.summary}
        cta={{ href: '/contact', label: 'Book a demo' }}
        secondaryCta={{ href: '/compare', label: 'All comparisons' }}
        story={
          <CompareStory
            left={page.leftColumnLabel ?? 'Logistics OS (Doorear)'}
            right={page.rightColumnLabel ?? 'Typical TMS'}
            rows={page.comparisonRows}
          />
        }
      />
      <SectionShell tone='surface' bordered spacing='compact'>
        <div className='marketing-container max-w-4xl'>
          <ScrollReveal className='overflow-x-auto'>
            <table className='w-full min-w-[520px] border-collapse text-left text-sm'>
              <thead>
                <tr className='border-b border-[var(--app-border)]'>
                  <th className='py-3 pr-4 font-semibold text-[var(--app-foreground)]'>
                    Aspect
                  </th>
                  <th className='py-3 pr-4 font-semibold text-[var(--app-primary)]'>
                    {page.leftColumnLabel ?? 'Logistics OS (Doorear)'}
                  </th>
                  <th className='py-3 font-semibold text-[var(--app-muted)]'>
                    {page.rightColumnLabel ?? 'Typical TMS'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {page.comparisonRows.map((row) => (
                  <tr key={row.aspect} className='border-b border-[var(--app-border)]/80'>
                    <td className='py-4 pr-4 font-medium text-[var(--app-foreground)]'>
                      {row.aspect}
                    </td>
                    <td className='py-4 pr-4 text-[var(--app-muted)]'>{row.los}</td>
                    <td className='py-4 text-[var(--app-muted)]'>{row.tms}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollReveal>

          <div className='mt-14 grid gap-8 md:grid-cols-2'>
            <ScrollReveal>
              <div className='premium-glass-panel rounded-2xl border border-[var(--app-primary)]/20 p-6 md:p-8'>
                <h2 className='text-lg font-bold text-[var(--app-foreground)]'>
                  When Doorear fits
                </h2>
                <ul className='mt-4 space-y-2 text-sm text-[var(--app-muted)]'>
                  {page.whenDoorear.map((item) => (
                    <li key={item} className='flex gap-2'>
                      <span className='mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--app-primary)]' />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.06}>
              <div className='premium-glass-panel rounded-2xl border border-[var(--app-border)] p-6 md:p-8'>
                <h2 className='text-lg font-bold text-[var(--app-foreground)]'>
                  When to evaluate alternatives
                </h2>
                <ul className='mt-4 space-y-2 text-sm text-[var(--app-muted)]'>
                  {page.whenAlternative.map((item) => (
                    <li key={item} className='flex gap-2'>
                      <span className='mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--app-muted)]' />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal className='mt-10 text-sm text-[var(--app-muted)]'>
            Related:{' '}
            {(page.relatedLinks ?? [
              { href: '/glossary/logistics-operating-system', label: 'LOS definition' },
              { href: '/glossary/tms', label: 'TMS definition' },
              { href: '/solutions/transport-management', label: 'Transport management' },
            ]).map((link, i, arr) => (
              <span key={link.href}>
                <Link
                  href={link.href}
                  className='font-semibold text-[var(--app-primary)] hover:underline'>
                  {link.label}
                </Link>
                {i < arr.length - 1 ? ' · ' : null}
              </span>
            ))}
          </ScrollReveal>
        </div>
      </SectionShell>
      <FAQSection items={page.faqs} title='Comparison FAQ' />
      <CTABlock
        title='Map Doorear to your network'
        description='Book a demo to see bookings, hubs, MIS, and branch permissions on your data model—with honest scope on modules and integrations.'
      />
    </>
  )
}
