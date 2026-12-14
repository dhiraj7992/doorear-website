import { ScrollReveal, SectionShell } from '@/components/marketing/primitives'
import type { DepthGuide } from '@/lib/depth-guides'

/**
 * Long-form guide block: a short "quick answer" first (for snippets and AI
 * answers), then sections with paragraphs, bullets and simple tables.
 */
export default function DepthGuideSection({ guide }: { guide: DepthGuide }) {
  return (
    <SectionShell tone='surface' bordered spacing='compact'>
      <div className='marketing-container max-w-3xl'>
        <ScrollReveal>
          <article className='premium-glass-panel rounded-3xl border border-[var(--app-border)] p-7 md:p-10'>
            <h2 className='text-2xl font-bold text-[var(--app-foreground)] md:text-3xl'>
              {guide.title}
            </h2>
            <div className='mt-5 rounded-2xl border-l-4 border-[var(--app-primary)] bg-[var(--app-primary)]/5 px-5 py-4'>
              <p className='text-xs font-semibold uppercase tracking-wider text-[var(--app-primary)]'>
                Quick answer
              </p>
              <p className='mt-2 text-base leading-relaxed text-[var(--app-foreground)]'>
                {guide.answer}
              </p>
            </div>

            {guide.sections.map((section) => (
              <section key={section.heading} className='mt-10 py-0'>
                <h3 className='text-xl font-semibold text-[var(--app-foreground)]'>
                  {section.heading}
                </h3>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 48)}
                    className='mt-4 text-base leading-relaxed text-[var(--app-muted)]'>
                    {paragraph}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className='mt-4 space-y-2.5 text-base leading-relaxed text-[var(--app-muted)]'>
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className='flex gap-2'>
                        <span className='mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--app-primary)]' />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
                {section.table && (
                  <dl className='mt-5 space-y-3 md:hidden'>
                    {section.table.rows.map((row) => (
                      <div
                        key={`m-${row.join('|')}`}
                        className='rounded-2xl border border-[var(--app-border)] px-4 py-3 text-sm'>
                        <dt className='font-semibold text-[var(--app-foreground)]'>{row[0]}</dt>
                        {row.slice(1).map((cell, index) => (
                          <dd key={`${index}-${cell}`} className='mt-1.5 text-[var(--app-muted)]'>
                            {section.table && section.table.headers.length > 2 && (
                              <span className='font-medium text-[var(--app-foreground)]'>
                                {section.table.headers.at(index + 1)}:{' '}
                              </span>
                            )}
                            {cell}
                          </dd>
                        ))}
                      </div>
                    ))}
                  </dl>
                )}
                {section.table && (
                  <div className='mt-5 hidden overflow-x-auto rounded-2xl border border-[var(--app-border)] md:block'>
                    <table className='w-full border-collapse text-left text-sm'>
                      <caption className='sr-only'>{section.table.caption}</caption>
                      <thead className='bg-[var(--app-primary)]/5'>
                        <tr>
                          {section.table.headers.map((header) => (
                            <th
                              key={header}
                              scope='col'
                              className='px-4 py-3 font-semibold text-[var(--app-foreground)]'>
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row) => (
                          <tr key={row.join('|')} className='border-t border-[var(--app-border)]'>
                            {row.map((cell, index) => (
                              <td
                                key={`${index}-${cell}`}
                                className={
                                  index === 0
                                    ? 'px-4 py-3 font-medium text-[var(--app-foreground)]'
                                    : 'px-4 py-3 text-[var(--app-muted)]'
                                }>
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </article>
        </ScrollReveal>
      </div>
    </SectionShell>
  )
}
