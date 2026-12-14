import type { Metadata } from 'next'
import CTABlock from '@/components/marketing/CTABlock'
import FaqHubSections from '@/components/marketing/FaqHubSections'
import MarketingPageHero from '@/components/marketing/MarketingPageHero'
import { SITE_NAME } from '@/components/marketing/site-config'
import { faqCategories, getAllFaqsFlat } from '@/lib/geo-faq-hub'
import { breadcrumbJsonLd, faqJsonLdFromItems } from '@/lib/seo-jsonld'
import ChatStory from '@/components/marketing/stories/ChatStory'

export const metadata: Metadata = {
  title: 'FAQ — Logistics Marketplace & Operating System',
  description:
    'Answers about Doorear: logistics marketplace, courier aggregation, multi-carrier shipping, TMS, RFQ, pricing in INR, security, and implementation for Indian networks.',
  alternates: { canonical: '/faq' },
  openGraph: {
    title: `FAQ | ${SITE_NAME}`,
    description: 'Frequently asked questions about Doorear logistics software.',
    url: '/faq',
  },
}

export default function FaqPage() {
  const allFaqs = getAllFaqsFlat()
  const breadcrumbs = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'FAQ', path: '/faq' },
  ])

  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLdFromItems(allFaqs)) }}
      />
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <MarketingPageHero
        eyebrow='Resources · FAQ'
        title={
          <>
            Answers about{' '}
            <span className='aigocy-gradient-text'>Doorear &amp; logistics software</span>
          </>
        }
        description='Clear, quotable answers for operators, finance, and IT teams evaluating a logistics marketplace and operating system in India.'
        cta={{ href: '/contact', label: 'Ask our team' }}
        secondaryCta={{ href: '/glossary', label: 'Glossary' }}
        story={
          <ChatStory
            title='Ask Doorear'
            badge='FAQ'
            statusLabel='Quotable answers'
            lines={allFaqs.slice(0, 2).flatMap((f) => [
              { from: 'you' as const, text: f.q },
              { from: 'doorear' as const, text: f.a.length > 150 ? `${f.a.slice(0, 147).trimEnd()}…` : f.a },
            ])}
            outcome={{ label: 'More answers', detail: `${allFaqs.length} answers across ${faqCategories.length} topics below` }}
          />
        }
      />
      <FaqHubSections categories={faqCategories} />
      <CTABlock
        title='Did not find your question?'
        description='Book a demo for rollout-specific answers on branches, integrations, procurement modules, and subscription fit.'
      />
    </>
  )
}
