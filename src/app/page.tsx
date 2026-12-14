import type { Metadata } from 'next'
import HomeHero from '@/components/marketing/home/HomeHero'
import HomeProductShowcase from '@/components/marketing/home/HomeProductShowcase'
import HomeCTA from '@/components/marketing/home/HomeCTA'
import { ScrollProgressBar } from '@/components/marketing/home/fx'
import HomeOperatorStats from '@/components/marketing/HomeOperatorStats'
import TrustedByStrip from '@/components/marketing/TrustedByStrip'
import FAQSection from '@/components/marketing/FAQSection'
import { faqJsonLd } from '@/components/marketing/faq-content'
import {
  IndiaMarketSection,
  WorkflowSection,
} from '@/components/marketing/HomeSections'
import HomePlatformSection from '@/components/marketing/HomePlatformSection'
import HomeSolutionsCapabilityStrip from '@/components/marketing/HomeSolutionsCapabilityStrip'
import AISection from '@/components/marketing/AISection'
import AIDemoSection from '@/components/marketing/AIDemoSection'
import {
  getOgImageUrl,
  getSiteUrl,
  SITE_DESCRIPTION,
  SITE_NAME,
} from '@/components/marketing/site-config'
import { safeJsonLdStringify } from '@/lib/safe-jsonld'

const HOME_TITLE = 'Logistics Management Software for Courier & 3PL Teams'

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: SITE_DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Logistics marketplace & operating system`,
    description: SITE_DESCRIPTION,
    url: '/',
    // Page-level openGraph replaces the layout's, so the share image must be repeated here.
    images: [
      {
        url: getOgImageUrl(),
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} logistics operations platform`,
      },
    ],
  },
}

const FEATURE_LIST = [
  'Forward booking and AWB-style orders',
  'Bags, manifests, inward legs, and delivery runs',
  'Branch hierarchy and branch-scoped users',
  'Serviceable PIN / location master validation',
  'Operational dashboard and MIS',
  'Sales and purchase analytics (where enabled)',
  'Roles, invites, and secure access',
  'Multi-tenant isolation and subscriptions',
  'AI exception copilot and SLA risk signals',
  'GST-aware company and billing contexts',
]

export default function HomePage() {
  const siteUrl = getSiteUrl()

  const softwareJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${siteUrl}/#software`,
    name: SITE_NAME,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Logistics management software',
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
      description: 'Free trial available',
    },
    description: SITE_DESCRIPTION,
    url: siteUrl,
    inLanguage: 'en-IN',
    areaServed: { '@type': 'Country', name: 'India' },
    audience: {
      '@type': 'BusinessAudience',
      audienceType:
        'Manufacturers, eCommerce companies, distributors, courier companies, transporters, and 3PL providers',
    },
    featureList: FEATURE_LIST,
    screenshot: [
      `${siteUrl}/images/insights/Hub_operations.png`,
      `${siteUrl}/images/insights/MIS_report.png`,
      `${siteUrl}/images/insights/Sales_analytics.png`,
      `${siteUrl}/images/insights/User_access.png`,
    ],
    publisher: { '@id': `${siteUrl}/#organization` },
  }

  const webPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${siteUrl}/#webpage`,
    url: siteUrl,
    name: `${HOME_TITLE} | ${SITE_NAME}`,
    description: SITE_DESCRIPTION,
    inLanguage: 'en-IN',
    isPartOf: { '@id': `${siteUrl}/#website` },
    about: { '@id': `${siteUrl}/#software` },
    publisher: { '@id': `${siteUrl}/#organization` },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: `${siteUrl}/images/insights/MIS_report.png`,
    },
  }

  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: safeJsonLdStringify(softwareJsonLd) }}
      />
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: safeJsonLdStringify(webPageJsonLd) }}
      />
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: safeJsonLdStringify(faqJsonLd()) }}
      />
      <ScrollProgressBar />
      <HomeHero />
      <HomeOperatorStats />
      <TrustedByStrip />
      <IndiaMarketSection />
      <AISection />
      <AIDemoSection />
      <HomeProductShowcase />
      <HomePlatformSection />
      <HomeSolutionsCapabilityStrip />
      <WorkflowSection />
      <HomeCTA
        title='See Doorear on your data model'
        description='Book a live walkthrough to map branches, permissions, MIS, and subscription allowances to your network. Use Get Started when you are ready to pilot with a defined hub set and success criteria.'
      />
      <FAQSection />
    </>
  )
}
