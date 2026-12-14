import type { Metadata } from 'next'
import MarketingPageHero from '@/components/marketing/MarketingPageHero'
import ContactPageSections from '@/components/marketing/ContactPageSections'
import {
  APP_SIGNUP_URL,
  getSiteUrl,
  SITE_NAME,
} from '@/components/marketing/site-config'
import ChatStory from '@/components/marketing/stories/ChatStory'

export const metadata: Metadata = {
  title: 'Contact Sales — Book a Demo',
  description:
    'Reach the Doorear team at doorear.com: book a demo, ask about multi branch courier software fit, or discuss procurement, accounts, and subscription plans for your network.',
  keywords: [
    'contact Doorear',
    'book courier software demo',
    'logistics software sales contact',
    'courier management software consultation',
  ],
  alternates: { canonical: '/contact' },
  openGraph: {
    title: `Contact | ${SITE_NAME}`,
    description:
      'Talk to us about hubs, permissions, MIS, GST-oriented invoicing support, shipment top-ups, and honest billing.',
    url: '/contact',
    type: 'website',
  },
  twitter: {
    title: `Contact | ${SITE_NAME}`,
    description:
      'Book a rollout discussion for branches, MIS, permissions, and subscription planning.',
  },
}

export default function ContactPage() {
  const siteUrl = getSiteUrl()
  const webPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: `${SITE_NAME} Contact`,
    description:
      'Contact Doorear for demos, pricing, and rollout planning for courier and logistics operations.',
    url: `${siteUrl}/contact`,
    inLanguage: 'en',
  }

  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <MarketingPageHero
        eyebrow='Contact · Sales & onboarding'
        title={
          <>
            Let&apos;s map <span className='aigocy-gradient-text'>your rollout</span> together
          </>
        }
        description={
          <>
            Book a demo or message {SITE_NAME}. Share branches, booking volumes,
            seat counts, and what “go-live” means—whether you are evaluating
            Standard vs Enterprise or need a Custom quote with unlimited
            shipments.
          </>
        }
        extra='We respond with concrete next steps and honest scope—not generic brochures or integration promises your tenant has not deployed.'
        imageCaption='Sales & onboarding for Indian courier and 3PL operators—branch rollouts, MIS workshops, and finance alignment.'
        cta={{ href: '#contact-form', label: 'Send a message' }}
        secondaryCta={{ href: APP_SIGNUP_URL, label: 'Get Started' }}
        story={
          <ChatStory
            title='Talk to Doorear'
            badge='Demo request'
            lines={[
              { from: 'you', text: 'We run 12 branches and about 3,000 shipments a month. Can Doorear fit?' },
              { from: 'doorear', text: 'Yes. Let’s map your branches, seats and shipment limits to a plan first.' },
              { from: 'you', text: 'We also need GST-ready billing and branch-wise MIS.' },
              { from: 'doorear', text: 'Both are built in. We’ll show them on a walkthrough with your hub set.' },
            ]}
            outcome={{ label: 'Next step', detail: 'Live walkthrough booked with your rollout plan' }}
          />
        }
        summary='Contact Doorear to book a demo or get a quote. Share your branches, booking volumes and seat count, and the team will map them to Standard, Enterprise or a Custom plan with concrete next steps.'
      />
      <ContactPageSections />
    </>
  )
}
