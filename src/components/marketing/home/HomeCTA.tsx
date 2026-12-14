'use client'

import { ArrowRight } from 'lucide-react'
import { LinkButton } from '@/components/ui'
import { trackEvent } from '@/lib/analytics'
import { APP_SIGNUP_URL } from '../site-config'
import { DepthReveal, Spotlight, WordReveal } from './fx'

export default function HomeCTA({ title, description }: { title: string; description: string }) {
  return (
    <section aria-labelledby='home-cta-title' className='px-4 py-10 md:py-14'>
      <DepthReveal className='mx-auto max-w-[1280px]'>
        <Spotlight
          color='rgba(100,147,234,0.22)'
          className='relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-[#0f172a] to-[#0b1220] px-6 py-14 text-center shadow-[0_50px_120px_-50px_rgba(37,99,235,0.7)] md:px-16 md:py-20'>
          {/* 3D orbit rings */}
          <div aria-hidden className='pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 [perspective:900px] md:h-[720px] md:w-[720px]'>
            <div className='studio-rings relative h-full w-full'>
              <div className='studio-ring' />
              <div className='studio-ring' style={{ inset: '12%', transform: 'rotateZ(120deg)' }} />
              <div className='studio-ring' style={{ inset: '26%', transform: 'rotateZ(240deg)' }} />
            </div>
          </div>
          <div aria-hidden className='studio-floor studio-floor-dark pointer-events-none absolute inset-x-0 bottom-0 h-1/2 opacity-60'>
            <div className='studio-floor-grid' />
          </div>
          <div aria-hidden className='pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[var(--app-primary)]/30 blur-3xl' />
          <div aria-hidden className='pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-amber-500/20 blur-3xl' />

          <div className='relative z-10'>
            <h2 id='home-cta-title' className='mx-auto max-w-3xl text-3xl font-bold tracking-tight text-white md:text-5xl md:leading-[1.08]'>
              <WordReveal text={title} />
            </h2>
            <p className='mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg'>{description}</p>
            <div className='mt-9 flex flex-wrap items-center justify-center gap-3'>
              <LinkButton
                href={APP_SIGNUP_URL}
                variant='primary'
                size='cta'
                onClick={() => trackEvent('marketing_signup_click', { source: 'cta_block', cta: 'get_started' })}
                className='studio-cta-primary group relative overflow-hidden shadow-xl shadow-blue-600/40'>
                <span className='relative z-10 inline-flex items-center gap-2'>
                  Get Started
                  <ArrowRight className='h-4 w-4 transition group-hover:translate-x-1' />
                </span>
              </LinkButton>
              <LinkButton
                href='/contact'
                variant='secondary'
                size='cta'
                secondaryTone='muted'
                onClick={() => trackEvent('marketing_demo_click', { source: 'cta_block', cta: 'book_demo' })}
                className='border-white/20 bg-white/10 text-white hover:bg-white/15 hover:text-white'>
                Book Demo
              </LinkButton>
            </div>
          </div>
        </Spotlight>
      </DepthReveal>
    </section>
  )
}
