/** Blog posts for SEO — topics from docs/product-seo.md */
import type { DepthGuideTable } from '@/lib/depth-guides'

export type BlogPost = {
  slug: string
  title: string
  description: string
  /** Optional search-result title; title stays the visible H1. */
  seoTitle?: string
  /** Optional search-result description; description stays visible. */
  seoDescription?: string
  datePublished: string
  dateModified?: string
  heroImage?: string
  keywords: string[]
  /** Optional 2-3 sentence answer shown first (snippets and AI answers). */
  answer?: string
  /** Byline; defaults to DEFAULT_BLOG_AUTHOR. */
  authorName?: string
  /** Optional link for the "Next steps" box; falls back to the ranking landing link. */
  nextStepLink?: { label: string; href: string }
  sections: {
    heading: string
    paragraphs: string[]
    bullets?: string[]
    table?: DepthGuideTable
  }[]
}

/** Default blog byline (also used as the Article author in JSON-LD). */
export const DEFAULT_BLOG_AUTHOR = 'Darshi Sinha'

export const blogPosts: BlogPost[] = [
  {
    slug: 'multi-branch-courier-operations-one-dashboard',
    title: 'How to run multi-branch courier operations from one dashboard',
    description:
      'Courier branch management and multi branch courier software practices for ops heads—users, permissions, and daily KPIs in one logistics operations platform.',
    datePublished: '2026-01-15',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/web-ops-1.jpg',
    keywords: [
      'multi branch courier software',
      'courier branch management',
      'logistics operations platform',
    ],
    sections: [
      {
        heading: 'Why branch hierarchy matters',
        paragraphs: [
          'Growing courier and 3PL networks mirror real-world sites: hubs, branches, and last-mile units. When your software reflects that hierarchy, each team sees the right bookings, bags, and delivery runs—without cross-branch noise.',
          'Doorear is built as a multi-tenant logistics SaaS with branch-scoped users so operations heads and hub managers stay aligned with how work actually flows.',
        ],
      },
      {
        heading: 'Permissions that match responsibility',
        paragraphs: [
          'Granular roles reduce risk: only authorized users change bookings, user access, or billing-related setup. That is essential for courier company admin software used by mixed teams across India.',
        ],
      },
      {
        heading: 'Operational visibility',
        paragraphs: [
          'Pair branch structure with your logistics MIS dashboard to see today’s pipeline, delays, and delivery performance fast—without exporting spreadsheets for every standup.',
        ],
      },
    ],
  },
  {
    slug: 'booking-to-delivery-shipment-lifecycle-doorear',
    title: 'Booking to delivery: shipment lifecycle in a courier workspace',
    description:
      'From forward shipment booking and AWB-style orders to inward legs and delivery runs—what operators track in shipment booking software.',
    datePublished: '2026-01-22',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/web-logistics-hub.jpg',
    keywords: [
      'shipment booking software',
      'AWB booking system India',
      'last mile delivery operations software',
    ],
    sections: [
      {
        heading: 'A single system of record',
        paragraphs: [
          'Forward booking with AWB-style orders gives teams one place to create and revise consignments. Fewer errors mean fewer disputes with customers and partners.',
        ],
      },
      {
        heading: 'Handoffs you can explain',
        paragraphs: [
          'Bags, manifests, inward legs, and delivery runs model how freight moves from first mile to proof of delivery. Clear stages make handoffs auditable when something slips.',
        ],
      },
      {
        heading: 'Not a consumer tracking portal',
        paragraphs: [
          'The core B2B story is the operator workspace. Utility tracking and coverage routes support operations; positioning stays on teams running the network—not a standalone consumer parcel app.',
        ],
      },
    ],
  },
  {
    slug: 'pin-coverage-booking-validation-logistics',
    title: 'PIN coverage and booking validation for logistics networks',
    description:
      'Serviceable PIN and location master validation before booking—fewer invalid routes and better cost control for Indian courier networks.',
    datePublished: '2026-02-03',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/web-ops-3.jpg',
    keywords: [
      'logistics management software',
      'courier management software',
      '3PL operations platform',
    ],
    sections: [
      {
        heading: 'Validate before you commit',
        paragraphs: [
          'A serviceable PIN / location master helps teams confirm coverage before a booking is locked in. That reduces rework and protects margin on lanes you do not actually serve.',
        ],
      },
      {
        heading: 'Operational discipline',
        paragraphs: [
          'When dispatchers work inside shipment booking software that respects your network rules, you spend less time undoing bad bookings and more time moving freight.',
        ],
      },
    ],
  },
  {
    slug: 'logistics-mis-dashboard-operations-teams',
    title: 'Analytics for operations teams: MIS, deliveries, and commercial insight',
    description:
      'Logistics MIS dashboard patterns for courier operators—pipeline health, delivery performance, and sales & purchase analytics where enabled.',
    datePublished: '2026-02-12',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/page-features-ai.jpg',
    keywords: [
      'logistics MIS dashboard',
      'logistics operations platform',
      'courier management software',
    ],
    sections: [
      {
        heading: 'See today’s reality quickly',
        paragraphs: [
          'An operational dashboard helps teams answer: what is booked, what is delayed, and what completed with POD. That speed matters for daily control-room style standups.',
        ],
      },
      {
        heading: 'Commercial context alongside ops',
        paragraphs: [
          'Where enabled, sales and purchase analytics add procurement and revenue-side visibility next to operations—useful for founders and finance controllers who want one workspace.',
        ],
      },
    ],
  },
  {
    slug: 'roles-permissions-bookings-billing-safety',
    title: 'Roles and permissions: keeping bookings and billing safe',
    description:
      'RBAC, user invites, and optional enterprise sign-in—why multi-tenant isolation matters for 3PL and courier operators.',
    datePublished: '2026-02-20',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/page-solutions-ai.jpg',
    keywords: [
      'multi tenant logistics SaaS',
      'courier company admin software',
      '3PL operations platform',
    ],
    sections: [
      {
        heading: 'Least privilege by design',
        paragraphs: [
          'Separate who can book shipments from who can change company setup or view sensitive analytics. That reduces accidental changes and limits blast radius if credentials are misused.',
        ],
      },
      {
        heading: 'Onboarding that scales',
        paragraphs: [
          'User invites and optional modern identity options help enterprises adopt without forcing every branch through a manual IT ticket for every new hire.',
        ],
      },
    ],
  },
  {
    slug: 'gst-invoicing-accounts-logistics',
    title: 'Accounts and GST-oriented documents for logistics companies',
    description:
      'GST logistics invoicing software support: company profile fields, invoicing terms, AWB products, tax invoices, and vouchers tied to the same tenant as operations.',
    datePublished: '2026-03-01',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/page-pricing-ai.jpg',
    keywords: [
      'GST logistics invoicing software',
      'logistics management software',
      'courier management software',
    ],
    sections: [
      {
        heading: 'One tenant for ops and finance artifacts',
        paragraphs: [
          'Company profile, GST-oriented fields, and invoicing terms help documents stay consistent with how you bill customers. Finance sees artifacts linked to the same shipment activity operations teams manage.',
        ],
      },
      {
        heading: 'Software support, not tax advice',
        paragraphs: [
          'Doorear provides software structures for invoices and vouchers; your advisors remain responsible for compliance decisions in your jurisdictions.',
        ],
      },
    ],
  },
  {
    slug: 'procurement-rfq-proposals-agreements-logistics',
    title: 'Procurement workflows: RFQs, proposals, and agreements',
    description:
      'Procurement RFQ logistics software for vendor collaboration—RFQs, proposals, agreements, and public quotes without extra portals.',
    datePublished: '2026-03-10',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/web-ops-5.jpg',
    keywords: [
      'procurement RFQ logistics software',
      '3PL operations platform',
      'logistics operations platform',
    ],
    sections: [
      {
        heading: 'Faster vendor and customer collaboration',
        paragraphs: [
          'Structured RFQs and proposals reduce email threads and version chaos. When agreements follow the same workspace, commercial teams spend less time reconciling documents.',
        ],
      },
      {
        heading: 'Public quotes when you need them',
        paragraphs: [
          'Public quote flows can support scenarios where customers need a clear, shareable commercial artifact—without building a separate quoting portal.',
        ],
      },
    ],
  },
  {
    slug: 'subscription-plans-offline-billing-transparency',
    title: 'Subscription, usage, and transparent offline billing',
    description:
      'How plans, trials, limits, and offline payment intimation work—an honest enterprise-friendly story aligned with the product.',
    datePublished: '2026-03-18',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/doorear-plans-upgrade.png',
    keywords: [
      'Doorear logistics software',
      'multi tenant logistics SaaS',
      'courier management software',
    ],
    sections: [
      {
        heading: 'Clarity for finance teams',
        paragraphs: [
          'Subscription plans and usage reminders keep teams aware of trial status, limits, and renewal timing. Where checkout is not in-product, coordination happens offline—transparent copy builds trust with enterprise buyers.',
        ],
      },
      {
        heading: 'What we do not imply',
        paragraphs: [
          'Avoid promising a fully automated payment gateway checkout unless that is deployed for your tenant. Doorear emphasizes plan transparency and finance coordination as implemented.',
        ],
      },
    ],
  },
  {
    slug: 'what-is-logistics-operating-system',
    seoDescription:
      'A logistics operating system (LOS) is one platform for bookings, hub scans, delivery runs, MIS, RFQs and billing. Meaning, examples, and how an LOS differs from a TMS.',
    title: 'What is a logistics operating system (LOS)?',
    description:
      'A logistics operating system unifies bookings, hub execution, MIS, procurement, and billing for Indian supply chains—how Doorear differs from courier apps and generic TMS tools.',
    datePublished: '2026-04-01',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/hero-logistics.jpg',
    keywords: [
      'logistics operating system',
      'logistics operating system India',
      'logistics SaaS platform',
    ],
    sections: [
      {
        heading: 'Definition: more than tracking',
        paragraphs: [
          'A logistics operating system (LOS) is the operational layer where bookings, hub handoffs, delivery runs, analytics, and commercial workflows run in one multi-tenant workspace. It is not a consumer parcel tracker or a spreadsheet with a login screen.',
          'Doorear is built as a LOS for mid-market Indian networks—branch hierarchy, PIN validation, GST-oriented billing support, and optional procurement modules when you enable them.',
        ],
      },
      {
        heading: 'LOS vs TMS vs courier software',
        paragraphs: [
          'Transport management systems often focus on fleet and linehaul. Courier software may stop at AWB creation. A LOS connects operator execution, finance artifacts, and partner coordination—the daily work dispatchers and hub managers actually perform.',
        ],
      },
      {
        heading: 'When you need a LOS',
        paragraphs: [
          'If you operate multiple branches, negotiate lane capacity with partners, and close the month with finance asking for shipment-level truth, a LOS reduces reconciliation drag. Start with a defined hub set and success criteria—not a big-bang rip-and-replace.',
        ],
      },
    ],
  },
  {
    slug: 'logistics-marketplace-vs-courier-software',
    title: 'Logistics marketplace vs courier software: which do you need?',
    description:
      "Compare a logistics marketplace and operating system with standalone courier management software—when shippers, 3PLs, and transporters should choose Doorear's unified model.",
    datePublished: '2026-04-08',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/page-solutions.jpg',
    keywords: [
      'logistics marketplace India',
      'logistics marketplace vs courier software',
      'B2B logistics marketplace',
    ],
    sections: [
      {
        heading: 'Courier software alone',
        paragraphs: [
          'Courier management software excels when one operator runs bookings, hubs, and billing inside their own network. The buyer is usually an ops head or IT lead at a 3PL or courier company.',
        ],
      },
      {
        heading: 'Marketplace + operating system',
        paragraphs: [
          'A logistics marketplace connects shippers and logistics providers—but execution still needs discipline. Doorear combines network positioning with an operator workspace so partners do not fall back to WhatsApp and spreadsheets after the intro call.',
        ],
      },
      {
        heading: 'Practical decision guide',
        paragraphs: [
          'Choose courier software positioning when you are a single tenant scaling branches. Choose marketplace + LOS when you connect manufacturers, eCommerce brands, transporters, and 3PL partners who all need role-scoped visibility on shared lanes.',
        ],
      },
    ],
  },
  {
    slug: 'multi-carrier-shipping-software-india',
    title: 'Multi carrier shipping software: one workspace for Indian B2B networks',
    description:
      'How multi carrier shipping software reduces portal sprawl—AWB discipline, hub execution, PIN validation, and branch MIS when you ship across partners.',
    datePublished: '2026-05-01',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/web-logistics-hub.jpg',
    keywords: [
      'multi carrier shipping software',
      'multi carrier shipping software India',
      'multi carrier logistics software',
    ],
    sections: [
      {
        heading: 'Why multi-carrier breaks without a system of record',
        paragraphs: [
          'Each carrier portal trains teams to work differently—bookings, status language, and exception handling diverge. Finance then reconciles volumes that ops cannot explain lane by lane.',
          'Multi carrier shipping software should unify execution: one AWB story, hub stages, and MIS. See the Doorear solution page for multi-carrier shipping.',
        ],
      },
      {
        heading: 'Validate before you commit capacity',
        paragraphs: [
          'PIN validation and branch-scoped booking rules prevent bad routes from entering sortation—especially when partner coverage rules differ.',
        ],
      },
      {
        heading: 'Rollout without big-bang risk',
        paragraphs: [
          'Start with a defined hub set, success criteria for booking-to-POD, and permission boundaries per branch. Expand partner lanes once supervisors trust daily MIS.',
        ],
      },
    ],
  },
  {
    slug: 'courier-aggregator-platform-b2b-india',
    title: 'What is a courier aggregator? How it works for B2B operators in India',
    seoTitle: 'What is a Courier Aggregator? Meaning, Types & How It Works',
    description:
      'What a courier aggregator is, how it works, the difference between D2C shipping aggregators and B2B courier aggregator software, and how to choose one in India.',
    seoDescription:
      'A courier aggregator lets you ship through many courier partners from one platform. Learn how it works in India, D2C vs B2B aggregators, costs and how to choose.',
    datePublished: '2026-05-03',
    dateModified: '2026-12-14',
    heroImage: '/images/marketing/page-solutions-ai.jpg',
    keywords: [
      'what is courier aggregator',
      'courier aggregator',
      'courier aggregator platform India',
      'courier aggregator software',
      'courier aggregation software',
      'B2B courier aggregator',
    ],
    answer:
      'A courier aggregator is a platform that connects one business to many courier companies, so it can book, ship and track through all of them from one place. In India there are two kinds: D2C shipping aggregators for online sellers who want labels at good rates, and B2B courier aggregator software for courier companies, franchises and 3PLs that need to run partner shipments through their own branches and hubs.',
    sections: [
      {
        heading: 'Courier aggregator meaning, in simple words',
        paragraphs: [
          'A courier aggregator sits between a shipper and several courier partners. Instead of opening an account, a portal and a billing relationship with each courier, the shipper works with one platform. The platform passes each shipment to a partner and brings the status back into one view.',
          "For a small online seller, that mostly means cheaper labels and less admin. For a courier company or 3PL, it means control: every partner's shipments follow the same booking rules, hub process and reporting.",
        ],
      },
      {
        heading: 'How a courier aggregator works, step by step',
        paragraphs: [],
        bullets: [
          'Booking: the shipment is created once with sender, receiver, destination PIN, weight and payment mode (prepaid or COD).',
          'Partner selection: the shipment is assigned to a courier partner, by rules or by a person.',
          'AWB: the shipment gets an AWB or docket number that stays with it to the end.',
          'Pickup and hub: the parcel is picked up, scanned in at a hub, sorted, bagged and manifested.',
          'Delivery: the delivery hub sends it out for delivery (OFD) and records proof of delivery (POD), or an undelivered reason.',
          'Exceptions and returns: NDR follow-up, re-attempts and RTO are tracked against the same record.',
          'Billing and reports: shipment counts, COD and charges per partner come from the same data.',
        ],
      },
      {
        heading: 'D2C shipping aggregator vs B2B courier aggregator software',
        paragraphs: [
          'Most articles about courier aggregators in India talk about D2C shipping apps. Those are useful for sellers, but a courier company or 3PL has different needs.',
        ],
        table: {
          caption: 'D2C shipping aggregator compared with B2B courier aggregator software',
          headers: ['', 'D2C shipping aggregator', 'B2B courier aggregator software'],
          rows: [
            [
              'Main user',
              'Online sellers and D2C brands',
              'Courier companies, franchises, 3PLs, enterprise shippers',
            ],
            [
              'Main goal',
              'Cheapest or fastest label per order',
              'Run partner shipments through your own network',
            ],
            [
              'Branches and hubs',
              'Usually not modelled',
              'Branch hierarchy, hub inward, sort, bag, manifest',
            ],
            [
              'Access control',
              'One seller account',
              'Role-based access per branch and franchise point',
            ],
            ['Reporting', 'Orders and shipments per seller', 'MIS by branch, partner and lane'],
            [
              'Pricing',
              'Pay per shipment, often bundled with freight',
              'Software subscription; freight agreed with partners',
            ],
          ],
        },
      },
      {
        heading: 'Benefits of using a courier aggregator',
        paragraphs: [],
        bullets: [
          'Wider PIN coverage, because different partners cover different areas.',
          'Backup capacity during festive and sale peaks.',
          'One place for bookings and tracking instead of many partner portals.',
          'Fewer bad bookings when PIN serviceability is checked up front.',
          'Cleaner month-end, since partner volumes and COD come from one system.',
        ],
      },
      {
        heading: 'How to choose a courier aggregator in India',
        paragraphs: [
          'Start with who you are. If you are an online seller shipping your own orders, compare D2C aggregators on rates, COD remittance speed and NDR handling. If you are a courier company, franchise network or 3PL, compare B2B courier aggregator software on how well it runs your branches and hubs.',
        ],
        bullets: [
          'Does it handle the full lifecycle: booking, hub, OFD, POD, NDR and RTO?',
          'Can each branch or franchise point see only its own shipments?',
          'Which courier partners does it connect to today, and how?',
          'Does MIS compare partners and branches on the same numbers?',
          'Is pricing clear in INR, including users, shipments and add-ons?',
        ],
      },
      {
        heading: 'How Doorear fits',
        paragraphs: [
          'Doorear is B2B courier aggregator software inside a logistics management platform for courier & 3PL networks. Partner carriers are coordinated in one workspace, every branch books and scans on the same consignment record, and supervisors see OFD, delays and MIS across partners. Partner integrations vary by deployment, so confirm your partners during the demo. See the courier aggregator solution page for details.',
        ],
      },
    ],
  },
  {
    slug: 'logistics-marketplace-india-b2b-guide',
    title: 'Logistics marketplace India: B2B networks vs consumer shipping',
    description:
      'How a logistics marketplace India teams can use connects shippers and carriers with bookings, hub ops, and role-scoped visibility.',
    datePublished: '2026-05-06',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/page-solutions.jpg',
    keywords: [
      'logistics marketplace India',
      'logistics marketplace platform',
      'B2B logistics network India',
    ],
    sections: [
      {
        heading: 'Marketplace without execution discipline fails',
        paragraphs: [
          'Introductions between shippers and 3PLs are easy; shared operational truth is hard. A marketplace layer needs bookings, hub handoffs, and MIS in one workspace.',
        ],
      },
      {
        heading: 'Who benefits from a B2B marketplace model',
        paragraphs: [
          'Manufacturers, eCommerce ops, transporters, and 3PL partners running branch-heavy Indian networks—see the logistics marketplace India solution page on Doorear.',
        ],
      },
    ],
  },
  {
    slug: 'transport-management-platform-courier-3pl',
    title: 'Transport management platform for courier & 3PL execution',
    description:
      'Transport management platform capabilities that matter for Indian courier networks—bags, manifests, inward legs, delivery runs, and branch hierarchy.',
    datePublished: '2026-05-08',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/hero-logistics-hub.jpg',
    keywords: [
      'transport management platform',
      'transport management platform India',
      'TMS software India courier',
    ],
    sections: [
      {
        heading: 'TMS language vs courier reality',
        paragraphs: [
          'Fleet-heavy TMS marketing often underserves hub sort, franchise branches, and AWB-style booking discipline. Courier-first transport management maps stages operators actually run.',
        ],
      },
      {
        heading: 'Stages supervisors can audit',
        paragraphs: [
          'Bags, manifests, inward legs, and delivery runs create accountability from booking through POD—review the transport management platform solution on Doorear.',
        ],
      },
    ],
  },
  {
    slug: 'shipment-tracking-software-b2b-operators',
    seoTitle: 'Shipment Tracking Software for B2B Courier Teams',
    seoDescription:
      'B2B shipment tracking software for Indian courier and 3PL teams: track every AWB from booking to hub, OFD and POD, and give CS, dispatch and leaders one record.',
    title: 'Shipment tracking software for operators—not only customer pings',
    description:
      'B2B shipment tracking software ties AWB lifecycle stages to hub and OFD MIS so CS, dispatch, and leadership share one consignment record.',
    datePublished: '2026-05-10',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/web-ops-5.jpg',
    keywords: [
      'shipment tracking software',
      'shipment tracking software India',
      'B2B shipment tracking platform',
    ],
    sections: [
      {
        heading: 'Tracking that matches hub reality',
        paragraphs: [
          'Customer-facing status pages help CS—but supervisors need inward queues, OFD progress, and POD gaps before escalations arrive.',
        ],
      },
      {
        heading: 'One record across teams',
        paragraphs: [
          'Doorear shipment tracking software keeps booking, hub, and delivery stages in one tenant. See the shipment tracking feature page for rollout questions.',
        ],
      },
    ],
  },
  {
    slug: 'rfq-management-software-logistics-india',
    title: 'RFQ management software inside your logistics workspace',
    description:
      'RFQ management software for logistics procurement—structured RFQs, proposals, and agreements next to operational shipment data.',
    datePublished: '2026-05-12',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/web-ops-5.jpg',
    keywords: [
      'RFQ management software',
      'RFQ management software logistics',
      'logistics RFQ software India',
    ],
    sections: [
      {
        heading: 'Stop losing versions in email',
        paragraphs: [
          'RFQ threads without audit trails delay lane decisions. Software structures reduce chaos—but procurement modules must be enabled for your tenant.',
        ],
      },
      {
        heading: 'Commercial + ops alignment',
        paragraphs: [
          'When analytics modules are on, commercial teams reference operational performance beside RFQs. Explore RFQ management software on Doorear.',
        ],
      },
    ],
  },
  {
    slug: 'logistics-partner-management-software-guide',
    title: 'Logistics partner management: onboard carriers without WhatsApp chaos',
    description:
      'Logistics partner management software patterns—branch-scoped access, hub accountability, and MIS for multi-partner courier networks in India.',
    datePublished: '2026-05-15',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/page-solutions-ai.jpg',
    keywords: [
      'logistics partner management',
      'logistics partner management software',
      'carrier partner management platform',
    ],
    sections: [
      {
        heading: 'Relationships need operational truth',
        paragraphs: [
          'Partner SLAs discussed without shared data become arguments. Partner management ties bookings, hub handoffs, and volume visibility to one workspace.',
        ],
      },
      {
        heading: 'RBAC for partner-heavy networks',
        paragraphs: [
          'Branch hierarchy limits cross-network noise while central ops retains control-tower views—see logistics partner management on Doorear.',
        ],
      },
    ],
  },
  {
    slug: 'courier-franchise-software-multi-branch',
    title: 'Courier franchise software for central ops and local branches',
    description:
      'Courier franchise software that balances franchise booking autonomy with headquarters MIS, PIN validation, and permission boundaries.',
    datePublished: '2026-05-18',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/web-logistics-hub.jpg',
    keywords: [
      'courier franchise software',
      'courier franchise management software India',
      'franchise courier operations platform',
    ],
    sections: [
      {
        heading: 'Franchise scale needs validation upstream',
        paragraphs: [
          'Local booking freedom without PIN and branch rules creates hub rework. Franchise software should enforce discipline before sortation.',
        ],
      },
      {
        heading: 'Central MIS without micromanaging every scan',
        paragraphs: [
          'Head office needs throughput, OFD, and delay patterns by franchise point—review the courier franchise software solution page.',
        ],
      },
    ],
  },
  {
    slug: 'last-mile-delivery-platform-india-b2b',
    title: 'Last mile delivery platform: from hub sort to POD',
    description:
      'Last mile delivery platform capabilities for Indian B2B networks—delivery runs, OFD tracking, POD, and hub handoffs in one lifecycle.',
    datePublished: '2026-05-20',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/page-features-ai.jpg',
    keywords: [
      'last mile delivery platform',
      'last mile delivery platform India',
      'last mile logistics software B2B',
    ],
    sections: [
      {
        heading: 'Last mile is a stage, not a bolt-on link',
        paragraphs: [
          'Platforms that only generate tracking URLs miss inward bottlenecks and OFD planning. Execution software connects hub sort to delivery runs and POD.',
        ],
      },
      {
        heading: 'Peak season readiness',
        paragraphs: [
          'Branch throughput views and shipment top-ups help supervisors during spikes—see the last mile delivery platform solution on Doorear.',
        ],
      },
    ],
  },
  {
    slug: 'supply-chain-visibility-platform-india',
    title: 'Supply chain visibility platform for branch-heavy logistics',
    description:
      'Supply chain visibility platform MIS for Indian networks—pipeline health, OFD, delays, and branch KPIs without monthly spreadsheet exports.',
    datePublished: '2026-05-22',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/page-features-ai.jpg',
    keywords: [
      'supply chain visibility platform',
      'supply chain visibility platform India',
      'logistics control tower software',
    ],
    sections: [
      {
        heading: 'Visibility for daily standups',
        paragraphs: [
          'Leadership should discover delays from dashboards—not only after customer escalations. Operational MIS tuned for control-room rhythm beats analyst turnaround.',
        ],
      },
      {
        heading: 'Branch-scoped truth',
        paragraphs: [
          'Hub managers and central ops need the same metrics language with scoped data—explore the supply chain visibility platform solution page.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-choose-logistics-marketplace-india',
    title: 'How to choose a logistics marketplace in India',
    description:
      'Evaluation checklist for B2B logistics marketplaces—execution discipline, branch model, integrations, and pilot criteria beyond rate introductions.',
    datePublished: '2026-06-01',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/page-solutions.jpg',
    keywords: [
      'logistics marketplace India',
      'choose logistics software',
      'B2B logistics evaluation',
    ],
    sections: [
      {
        heading: 'Start with execution, not introductions',
        paragraphs: [
          'A logistics marketplace should keep bookings, hubs, and MIS in one workspace after partners are onboarded—otherwise teams revert to WhatsApp and spreadsheets.',
        ],
      },
      {
        heading: 'Pilot with a defined hub set',
        paragraphs: [
          'Run a 90-day pilot on booking-to-POD, branch permissions, and finance alignment. See the logistics marketplace solution and book a demo for rollout-specific answers.',
        ],
      },
    ],
  },
  {
    slug: 'logistics-control-tower-checklist-india',
    title: 'Logistics control tower checklist for Indian operators',
    description:
      'Daily and weekly KPIs for a logistics control tower—OFD, inward backlog, branch throughput, and exception focus on Doorear MIS.',
    datePublished: '2026-06-02',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/page-features-ai.jpg',
    keywords: ['logistics control tower', 'supply chain visibility', 'logistics MIS dashboard'],
    sections: [
      {
        heading: 'Daily standup metrics',
        paragraphs: [
          'Pipeline volume, OFD progress, inward queue age, and recurring delay lanes should be visible in minutes—not after analyst exports.',
        ],
      },
      {
        heading: 'Connect visibility to action',
        paragraphs: [
          'A control tower fails if it only charts problems. Pair MIS with branch-scoped accountability and hub supervisor workflows.',
        ],
      },
    ],
  },
  {
    slug: 'reduce-rto-courier-networks-india',
    title: 'NDR and RTO in courier networks: causes, costs and how to reduce them',
    seoTitle: 'NDR and RTO in Courier: Meaning, Causes & How to Reduce',
    description:
      'What NDR (non-delivery report) and RTO (return to origin) mean for Indian courier and 3PL networks, why they happen, what they cost, and the booking, hub and delivery habits that reduce them.',
    seoDescription:
      'NDR and RTO explained for courier and 3PL teams in India: meaning, top causes, the real cost of a failed delivery, and 8 steps to reduce RTO from booking to POD.',
    datePublished: '2026-06-03',
    dateModified: '2026-12-18',
    heroImage: '/images/marketing/web-ops-3.jpg',
    keywords: [
      'NDR and RTO in courier',
      'reduce RTO courier',
      'NDR meaning courier',
      'non delivery report',
      'RTO in logistics',
    ],
    answer:
      'An NDR (non-delivery report) is raised when a delivery attempt fails. If the shipment still cannot be delivered after the allowed reattempts, it becomes an RTO (return to origin) and travels back to the sender. Courier networks reduce both by validating PIN codes and phone numbers at booking, closing every delivery run with a clear status, and acting on failed attempts the same day.',
    sections: [
      {
        heading: 'NDR and RTO: what they mean',
        paragraphs: [
          "A non-delivery report records a failed delivery attempt and the reason for it. It is a signal that something needs fixing before the next attempt: a phone number, an address, a delivery slot or the customer's willingness to accept.",
          "Return to origin (RTO) is what happens when those fixes do not come in time. Courier partners allow a limited number of reattempts; Delhivery's help centre, for example, describes up to three reattempts for forward shipments before the status moves to RTO (checked December 2026). Rules differ by partner and contract.",
        ],
      },
      {
        heading: 'Common reasons for failed deliveries',
        paragraphs: [],
        bullets: [
          'Customer not reachable or not available at the address.',
          'Incomplete or wrong address, landmark or PIN code.',
          'Customer refused the shipment or cancelled the order.',
          'Cash not ready for a cash-on-delivery (COD) shipment.',
          'Office or shop closed at the time of the attempt.',
          'Destination PIN not serviceable by the partner that was booked.',
          "Shipment reached the delivery branch too late for that day's run.",
        ],
      },
      {
        heading: 'What an RTO really costs',
        paragraphs: [
          'An RTO is paid for twice: once for the forward trip and again for the return. On top of that come hub handling in both directions, storage while the shipment waits, staff time on calls, and a customer who may not order again. For a courier or 3PL network, repeated RTOs on the same lanes also damage the relationship with the client who booked them.',
        ],
        table: {
          caption: 'Where an RTO adds cost',
          headers: ['Cost', 'Who usually pays'],
          rows: [
            ['Forward freight that earned nothing', 'Shipper or courier, by contract'],
            ['Return freight', 'Shipper or courier, by contract'],
            ['Hub handling, both directions', 'Courier or 3PL network'],
            ['Calls and follow-up', 'Customer service teams on both sides'],
            ['Lost order and repeat business', 'Shipper'],
          ],
        },
      },
      {
        heading: 'Eight steps to reduce NDR and RTO',
        paragraphs: [],
        bullets: [
          'Check PIN serviceability at booking, so shipments are never accepted for lanes no partner can deliver.',
          'Make receiver phone number and a landmark mandatory at booking for B2C shipments.',
          "Bag, manifest and dispatch on time, so shipments reach the delivery branch before the day's runs leave.",
          'Sort inward parcels by route and assign riders early in the day.',
          'Close every delivery run with a clear status: delivered with POD, or not delivered with a reason.',
          'Call or message the receiver the same day an attempt fails, before the next run.',
          'Review failed attempts by branch, rider and lane each morning, and fix repeat causes.',
          'Share failure reasons with the shipper, so they can fix addresses and COD confirmations at their end.',
        ],
      },
      {
        heading: 'Track NDR and RTO by lane, not only in total',
        paragraphs: [
          'A network-wide RTO rate hides the real problem. Most failures cluster in a few branches, PIN codes, partners or clients. Break the numbers down by delivery branch, lane and shipper, and the fixes become obvious: a rider shortage in one branch, a partner that is weak in one region, or one client with poor address data.',
        ],
      },
      {
        heading: 'How Doorear helps',
        paragraphs: [
          'Doorear validates serviceable PIN codes at booking, keeps bags, manifests and delivery runs on one shipment record, and shows bookings, manifests, received, out-for-delivery and delivered counts by branch in MIS. That makes it clear where shipments stall before they become failed attempts. NDR call workflows and partner-specific reattempt rules depend on your setup, so confirm them with our team during a demo.',
        ],
      },
    ],
  },
  {
    slug: 'hub-inward-queue-bottlenecks',
    title: 'Fix hub inward queue bottlenecks before SLAs slip',
    description:
      'Why inward legs bottleneck and how hub operations software surfaces lag patterns for Indian courier supervisors.',
    datePublished: '2026-06-04',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/hero-logistics-hub.jpg',
    keywords: ['hub inward operations', 'hub operations software', 'inward leg delays'],
    sections: [
      {
        heading: 'Inward is where drift starts',
        paragraphs: [
          'When inward queues grow, OFD promises slip downstream. Stage-level accountability makes root cause visible during standups.',
        ],
      },
      {
        heading: 'Supervisor workflows',
        paragraphs: [
          'Pair inward MIS with bag/manifest discipline so sortation teams know what must clear before the next dispatch window.',
        ],
      },
    ],
  },
  {
    slug: 'ofd-metrics-courier-standups',
    title: 'OFD metrics for courier daily standups',
    description:
      'Out-for-delivery KPIs branch managers should review every morning—OFD progress, delay patterns, and POD gaps.',
    datePublished: '2026-06-05',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/web-ops-1.jpg',
    keywords: ['OFD metrics courier', 'last mile KPIs', 'courier standup MIS'],
    sections: [
      {
        heading: 'OFD is a leading indicator',
        paragraphs: [
          'OFD progress predicts customer escalations before billing disputes. Track OFD by branch and lane, not only network totals.',
        ],
      },
      {
        heading: 'Close the loop with POD',
        paragraphs: [
          'OFD without POD discipline creates revenue leakage. Keep stages on one AWB record from booking through delivery.',
        ],
      },
    ],
  },
  {
    slug: '3pl-rollout-phases-branch-pilot',
    title: '3PL software rollout in phases: a branch pilot playbook and checklist',
    seoTitle: '3PL Software Rollout Plan: Phases, Pilot & Checklist',
    description:
      'How to roll out 3PL or courier operations software without disrupting daily work: what to prepare, how to run a branch pilot, success measures, and a go-live checklist.',
    seoDescription:
      'Roll out 3PL software safely: prepare master data, pilot one hub and its branches, measure daily MIS against your old numbers, then expand. Includes a go-live checklist.',
    datePublished: '2026-06-06',
    dateModified: '2026-12-18',
    heroImage: '/images/marketing/page-solutions-ai.jpg',
    keywords: [
      '3PL software rollout',
      '3PL software implementation',
      'logistics software implementation',
      'courier software go live',
      'branch pilot',
    ],
    answer:
      'Roll out 3PL software in phases: prepare master data, pilot one hub with the branches it serves, run the old process in parallel until daily numbers match, then add branches in batches. A network-wide switch on one day is the most common reason rollouts fail.',
    sections: [
      {
        heading: 'Why phased rollouts work',
        paragraphs: [
          'A 3PL or courier network cannot stop shipping to install software. Phasing limits the damage of any mistake to one hub, lets staff learn on real shipments, and gives leadership proof from their own numbers before the rest of the network moves.',
        ],
      },
      {
        heading: 'Phase 0: prepare before go-live',
        paragraphs: [],
        bullets: [
          'List every branch, hub and franchise point with its parent in the hierarchy.',
          'Clean the courier partner list and the serviceable PIN codes for each.',
          'Define roles: booking counter, hub supervisor, delivery desk, finance, head office.',
          'Decide the MIS numbers you will compare: booked, manifested, received, out for delivery, delivered.',
          'Pick the pilot: one hub and the delivery branches it feeds.',
        ],
      },
      {
        heading: 'Phase 1: pilot one hub and its branches',
        paragraphs: [
          'Run the pilot for one to two weeks. Book every pilot shipment in the new system, scan bags and manifests at the hub, and close delivery runs with POD. Keep the old sheet or system running in parallel and compare counts every morning.',
        ],
        table: {
          caption: 'Pilot success measures',
          headers: ['Measure', 'Good sign'],
          rows: [
            [
              'Daily counts',
              'Booked, manifested, received, OFD and delivered match the old records',
            ],
            ['Booking errors', 'Fewer wrong PINs and duplicate AWBs than before'],
            ['Staff adoption', 'Counter, hub and delivery desk use the system without workarounds'],
            ['MIS time', 'Daily report ready without manual merging'],
          ],
        },
      },
      {
        heading: 'Phase 2: expand in batches',
        paragraphs: [
          'Add branches in groups that share a hub, so each hub moves with its branches. Switch off the old process for a group once its numbers match. Leave franchise points with unusual processes for a later batch, after the core network is stable.',
        ],
      },
      {
        heading: 'Phase 3: add billing, partners and procurement',
        paragraphs: [
          'Once operations are stable, move GST invoicing, partner management and, if you use it, procurement and RFQs into the same system. Billing from the same shipment records removes the weight and POD disputes that come from copying data between tools.',
        ],
      },
      {
        heading: 'Go-live checklist',
        paragraphs: [],
        bullets: [
          'Branch hierarchy and roles set up and tested with one user per role.',
          'Serviceable PIN codes loaded for each partner.',
          'Label or AWB printing tested at the booking counter.',
          'Hub scan flow tested: inward, bag, manifest.',
          'Delivery desk tested: sort, assign rider, OFD, POD.',
          'Daily MIS compared with the old report for at least five working days.',
          'A named owner at the pilot hub for questions and issues.',
          'Data export tested, so you can always get your records out.',
        ],
      },
      {
        heading: 'Common mistakes',
        paragraphs: [],
        bullets: [
          'Switching the whole network on one day.',
          'Skipping master data cleanup and importing old errors.',
          'Giving every user full access instead of role-based access.',
          'Measuring go-live by logins instead of matching daily numbers.',
        ],
      },
    ],
  },
  {
    slug: 'manufacturer-outbound-logistics-india',
    title: 'Manufacturer outbound logistics in India',
    description:
      'How manufacturers coordinate plant dispatch, hubs, and distributor lanes with booking discipline and GST-oriented billing support.',
    datePublished: '2026-06-07',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/web-logistics-hub.jpg',
    keywords: ['manufacturer outbound logistics', 'logistics software for manufacturers'],
    sections: [
      {
        heading: 'Outbound is multi-leg by default',
        paragraphs: [
          'Plant dispatch, regional hubs, and distributor delivery need one consignment story—not parallel spreadsheets per plant.',
        ],
      },
      {
        heading: 'Commercial alignment',
        paragraphs: [
          'Pair operational visibility with finance artifacts in one tenant when accounts modules are enabled.',
        ],
      },
    ],
  },
  {
    slug: 'ecommerce-peak-season-courier-capacity',
    title: 'eCommerce peak season capacity for courier networks',
    description:
      'Prepare courier networks for peak season with shipment top-ups, branch throughput views, and booking validation.',
    datePublished: '2026-06-08',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/web-ops-6.jpg',
    keywords: ['ecommerce peak season logistics', 'courier capacity planning', 'shipment top-ups'],
    sections: [
      {
        heading: 'Plan capacity before the spike',
        paragraphs: [
          'Review subscription allowances and shipment top-ups with finance before peak weeks—not after limits block bookings.',
        ],
      },
      {
        heading: 'Watch inward and OFD together',
        paragraphs: [
          'Peak failures show up in inward backlog first. Use branch throughput MIS during daily control-room standups.',
        ],
      },
    ],
  },
  {
    slug: 'logistics-software-security-rbac',
    title: 'Logistics software security and RBAC for growing networks',
    description:
      'Why multi-tenant logistics SaaS needs least-privilege roles, branch scoping, and safe delegation as you add hubs and franchises.',
    datePublished: '2026-06-09',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/page-solutions-ai.jpg',
    keywords: [
      'logistics software RBAC',
      'multi tenant logistics security',
      'branch scoped access',
    ],
    sections: [
      {
        heading: 'Least privilege by design',
        paragraphs: [
          'Separate booking, analytics, and company setup permissions to reduce accidental changes and credential misuse blast radius.',
        ],
      },
      {
        heading: 'Branch scoping scales safer',
        paragraphs: [
          'Franchise and hub teams should see only the consignments and KPIs they operate—while headquarters retains network views.',
        ],
      },
    ],
  },
  {
    slug: 'when-not-to-buy-generic-tms',
    title: 'When not to buy a generic TMS',
    description:
      'Scenarios where fleet-centric TMS tools underserve courier and 3PL hub networks—and what to buy instead.',
    datePublished: '2026-06-10',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/hero-logistics-hub.jpg',
    keywords: ['when not to buy TMS', 'courier software vs TMS', 'logistics operating system'],
    sections: [
      {
        heading: 'Hub-heavy networks need consignment stages',
        paragraphs: [
          'If inward sort and franchise booking define your day, a TMS trip model may not match how work actually flows.',
        ],
      },
      {
        heading: 'Consider a logistics OS',
        paragraphs: [
          'Evaluate a logistics operating system that includes transport execution, marketplace connectivity, and branch RBAC—compare LOS vs TMS before you buy.',
        ],
      },
    ],
  },
  {
    slug: 'best-courier-management-software-india',
    title: 'Best courier management software in India (2027): how to choose',
    seoTitle: 'Best Courier Management Software in India (2027)',
    description:
      "A buyer's guide to courier management software in India: the four types of tools, a feature checklist, pricing ranges in INR, and questions to ask before you buy.",
    seoDescription:
      'Compare the best courier management software and systems in India for 2027: a 7-tool shortlist, the 4 types of tools, must-have features and INR pricing.',
    datePublished: '2026-12-14',
    dateModified: '2026-12-22',
    heroImage: '/images/marketing/web-logistics-hub.jpg',
    nextStepLink: {
      label: 'Courier management software',
      href: '/solutions/courier-management-software',
    },
    keywords: [
      'best courier management software India',
      'top 10 courier management software in India',
      'courier management software',
      'courier software India',
      'courier management system',
      'logistics management software for courier companies',
    ],
    answer:
      'The best courier management software in India is the one that matches how your network runs. A courier company with branches and hubs needs booking, hub, delivery run, POD and MIS features in one system; an online seller mostly needs a shipping aggregator; a fleet-heavy business needs route planning. Shortlist by type first, then compare features, INR pricing and support.',
    sections: [
      {
        heading: 'The four types of courier software sold in India',
        paragraphs: [
          'Search for "courier management software" and you will see very different products side by side. Most fall into one of four types, and they solve different problems. Knowing the type saves weeks of demos.',
        ],
        table: {
          caption: 'Types of courier software in India',
          headers: ['Type', 'Built for', 'Typical features'],
          rows: [
            [
              'Courier operations software',
              'Courier companies, franchises, 3PLs with branches and hubs',
              'AWB booking, hub inward and sorting, manifests, delivery runs, POD, branch MIS, billing',
            ],
            [
              'Delivery and route management',
              'Businesses running their own riders or vans',
              'Route planning, rider apps, live tracking, electronic POD',
            ],
            [
              'D2C shipping aggregators',
              'Online sellers and D2C brands',
              'Rate comparison across couriers, label printing, NDR and COD handling',
            ],
            [
              'Enterprise logistics platforms',
              'Large shippers and carriers',
              'TMS, carrier management, control towers, heavy integrations',
            ],
          ],
        },
      },
      {
        heading: 'Examples of each type',
        paragraphs: [
          "Indian software directories list dozens of tools. On Techjockey's courier management software category (checked December 2026), India-built courier operations tools include E Planet Courier Automation, Citta Courier365cloud, Micraft, cTrunk and Gateway. Route and delivery tools such as Track-POD, Tookan and LogiNext Mile appear on SoftwareSuggest's courier management list. D2C aggregators and enterprise platforms are usually listed under shipping or logistics software instead.",
          'Doorear is courier operations software: logistics management software for courier & 3PL networks, with bookings, hubs, delivery runs, MIS and procurement in one multi-branch workspace.',
          "Directory listings change often, so treat any list (including this one) as a starting point and check each vendor's current product and pricing directly.",
        ],
      },
      {
        heading: 'Shortlist: courier software options in India (December 2026)',
        paragraphs: [
          'This shortlist uses only what each vendor or a public software directory showed in December 2026. It is not a ranking: the right pick depends on the type of business you run. Prices change, so confirm them with each vendor.',
        ],
        table: {
          caption: 'Courier software options in India, with published prices where shown',
          headers: ['Tool', 'Type', 'Built for', 'Published price (Dec 2026)', 'Where we checked'],
          rows: [
            [
              'Doorear',
              'Courier operations software',
              'Courier companies, franchise networks and 3PLs with branches and hubs',
              'Free 10-day trial; INR 499 to INR 24,999 a month; Enterprise from INR 45,000 a month',
              'doorear.com pricing page',
            ],
            [
              'Courier Mitra',
              'Courier aggregator and booking software',
              'Small courier and e-commerce businesses',
              'Plans listed from INR 1,000 to INR 24,000, plus INR 30,000 one-time setup',
              'Software Advice profile',
            ],
            [
              'cTrunk',
              'Courier and logistics software',
              'Courier businesses: parcel booking, invoicing, billing and accounts',
              'Annual subscription, price on request; 14-day trial',
              'GoodFirms profile',
            ],
            [
              'Courier365Cloud (Citta Solutions)',
              'Courier management software',
              'Courier companies',
              'Listed at INR 1,50,000 a month',
              'IndiaMART listing',
            ],
            [
              'LogiNext Mile',
              'Delivery and route management',
              'Businesses running delivery fleets',
              'Not shown on the pages we checked',
              'Capterra India listing',
            ],
            [
              'Locus',
              'Enterprise last-mile platform',
              'Large retail, FMCG, 3PL and e-commerce companies',
              'Custom pricing',
              'Locus website',
            ],
            [
              'Shipsy',
              'Enterprise logistics platform',
              'Large shippers, 3PLs and courier companies',
              'Not shown on the pages we checked',
              'Shipsy website',
            ],
          ],
        },
      },
      {
        heading: 'Features checklist for courier companies',
        paragraphs: [
          'If you run a courier company, franchise network or 3PL, check that the software covers the full shipment lifecycle, not only the booking screen.',
        ],
        bullets: [
          'AWB or docket booking with sender, receiver, PIN, weight and partner.',
          'Serviceable PIN validation before a booking is accepted.',
          'Hub operations: inward scan, sorting, bagging and manifests.',
          'Delivery runs with OFD status and proof of delivery (POD).',
          'Undelivered reasons, NDR follow-up and RTO tracking.',
          'Branch hierarchy and role-based access for franchise points and hubs.',
          'MIS dashboards by branch, partner and lane.',
          'GST-ready invoicing and accounts for Indian billing.',
          'Multi-carrier or partner management if you use more than one courier.',
          'Exports and APIs, so data is never locked in.',
        ],
      },
      {
        heading: 'What courier software costs in India',
        paragraphs: [
          'Pricing varies widely. Directory listings show everything from one-time licences to monthly SaaS plans: on Techjockey in December 2026, listed starting prices for Indian courier tools ranged from about INR 1,500 to about INR 12,000 (some monthly, some per licence), and many vendors only quote on request. Global delivery tools on SoftwareSuggest list prices in US dollars, usually per user or per driver.',
          'Doorear publishes INR pricing: a free 10-day trial (2 users, 100 shipments), Launch at INR 499 a month, Growth at INR 9,999 a month, Scale at INR 24,999 a month and Enterprise from INR 45,000 a month. Check the pricing page for current limits and add-ons.',
          'Compare total cost, not the headline price: count users, monthly shipments, branches, add-ons, implementation and support.',
        ],
      },
      {
        heading: 'Questions to ask in every demo',
        paragraphs: [],
        bullets: [
          'Can you show a booking moving from counter to hub to POD on your own sample data?',
          "How do branch and franchise permissions work? Can a branch see other branches' data?",
          'Which courier partners and tools do you integrate with today, and which are custom work?',
          'How are shipment limits, extra users and add-ons priced in INR?',
          'How long does a typical rollout take for a network our size, and who trains our staff?',
          'Can we export all our data if we leave?',
        ],
      },
      {
        heading: 'Which type should you pick?',
        paragraphs: [
          'Pick courier operations software if you run branches, hubs or franchise points and your pain is booking quality, hub delays or late MIS. Pick a route and delivery tool if your main problem is planning rider routes for your own fleet. Pick a D2C shipping aggregator if you are an online seller who just needs labels at good rates. Enterprise platforms make sense when you have large IT teams and many integrations.',
          'If you are a courier or 3PL network and want to see the operations approach on your own data, book a Doorear demo.',
        ],
      },
    ],
  },
  {
    slug: 'courier-management-software-pricing-india',
    title: 'Courier management software pricing in India: what you actually pay',
    seoTitle: 'Courier Software Price in India (2027): Plans & Costs',
    description:
      'What courier management software costs in India: common pricing models, typical INR ranges, hidden costs, and worked examples to estimate your monthly bill.',
    seoDescription:
      'Courier management software price in India explained: pricing models, INR ranges, hidden costs like users, shipments and support, plus worked monthly examples.',
    datePublished: '2026-12-15',
    heroImage: '/images/marketing/web-ops-2.jpg',
    keywords: [
      'courier software price India',
      'courier management software pricing',
      'courier management software cost',
      'logistics software price India',
      'courier software subscription',
    ],
    answer:
      'Courier management software in India ranges from free trials and entry plans under INR 1,000 a month to enterprise contracts above INR 45,000 a month. What you actually pay depends on users, monthly shipments, branches, add-ons and support level. Always compare total monthly cost for your real volume, not the headline price.',
    nextStepLink: { label: 'Doorear pricing and calculator', href: '/pricing' },
    sections: [
      {
        heading: 'How courier software is priced in India',
        paragraphs: [
          'Vendors in India use a handful of pricing models. Knowing which one you are looking at makes quotes easier to compare, because a low headline price on one model can cost more than a higher price on another.',
        ],
        table: {
          caption: 'Common pricing models for courier software',
          headers: ['Model', 'How it works', 'Watch out for'],
          rows: [
            [
              'Monthly SaaS plan',
              'Fixed fee per month with included users and shipments',
              'Overage charges once you cross limits',
            ],
            ['Per user', 'Fee for each login or seat', 'Branch and hub staff add up fast'],
            ['Per shipment', 'Fee per AWB or docket booked', 'Peak season bills can jump sharply'],
            [
              'One-time licence',
              'Pay once, often installed on your own server',
              'Yearly AMC, upgrades and hosting are extra',
            ],
            [
              'Custom quote',
              'Priced after a demo and scoping call',
              'Hard to compare without a written breakdown',
            ],
          ],
        },
      },
      {
        heading: 'Typical price ranges in INR',
        paragraphs: [
          'Published prices are a useful sanity check. On Techjockey\'s courier management software category (checked December 2026), listed starting prices for India-built courier tools ranged from about INR 1,500 to about INR 12,000, with some quoted monthly and some per licence. Many vendors show "price on request" instead.',
          'Global delivery and route tools listed on SoftwareSuggest usually price in US dollars per user or per driver, so the INR cost moves with the exchange rate and your team size.',
          'For a small courier office, expect entry plans in the low thousands of rupees a month. For a multi-branch network with hubs, expect tens of thousands a month once users, shipments and support are counted. Large enterprise rollouts are usually custom.',
        ],
      },
      {
        heading: 'Costs that are easy to miss',
        paragraphs: [
          'The plan price is rarely the full bill. Ask every vendor to put these items in writing before you sign.',
        ],
        bullets: [
          'Extra users beyond the included seats, especially for hub and delivery staff.',
          'Shipment overage or top-up packs when monthly volume crosses the plan limit.',
          'Additional branches, hubs or franchise points.',
          'Paid support tiers with faster response times.',
          'Setup, data migration from Excel or an old system, and staff training.',
          'Integrations with courier partners, e-commerce stores or accounting tools.',
          'Hardware such as barcode scanners and label printers.',
          'GST on the subscription (software is billed with GST in India).',
          'Annual maintenance (AMC) for one-time licences.',
        ],
      },
      {
        heading: 'Doorear pricing as a reference',
        paragraphs: [
          'Doorear publishes its INR plans on the pricing page so you can estimate cost before a sales call. Figures below are as listed in December 2026; check the pricing page for the current numbers.',
        ],
        table: {
          caption: 'Doorear plans (December 2026)',
          headers: ['Plan', 'Monthly fee', 'Included users', 'Included shipments'],
          rows: [
            ['Free (10-day trial)', 'INR 0', '2', '100'],
            ['Launch', 'INR 499', '2', '500'],
            ['Growth', 'INR 9,999', '15', '2,500'],
            ['Scale', 'INR 24,999', '40', '8,000'],
            ['Enterprise', 'From INR 45,000', 'Custom', 'Custom'],
          ],
        },
      },
      {
        heading: 'Add-ons on Doorear plans',
        paragraphs: [
          'Extra users cost INR 499 a month each on Launch, INR 399 on Growth and INR 299 on Scale. Shipment top-up packs are INR 1,200 for 500 shipments, INR 4,200 for 2,000 and INR 9,500 for 5,000. Standard support (48 business hours) is included; Silver, Gold and Platinum support tiers cost INR 7,500, INR 20,000 and INR 45,000 a month. Annual billing gets a 10% discount.',
        ],
      },
      {
        heading: 'Worked examples',
        paragraphs: [
          "These examples use Doorear's December 2026 list prices before GST, to show how the pieces add up. Your vendor's numbers will differ, but the method is the same.",
        ],
        table: {
          caption: 'Estimated monthly cost by network size (before GST)',
          headers: ['Network', 'Needs', 'Estimate'],
          rows: [
            [
              'Single courier office',
              '2 users, about 400 shipments a month',
              'Launch plan: INR 499',
            ],
            [
              'Small network',
              '4 users, about 900 shipments a month',
              'Launch INR 499 + 2 extra users INR 998 + 500-shipment pack INR 1,200 = INR 2,697',
            ],
            [
              'Growing multi-branch network',
              '15 users, about 2,500 shipments a month',
              'Growth plan: INR 9,999',
            ],
            [
              'Regional network with hubs',
              '45 users, about 9,500 shipments a month',
              'Scale INR 24,999 + 5 extra users INR 1,495 + 2,000-shipment pack INR 4,200 = INR 30,694',
            ],
          ],
        },
      },
      {
        heading: 'How to compare quotes fairly',
        paragraphs: [
          'Put every quote into the same sheet: your users, monthly shipments in a normal month and a peak month, number of branches, the support level you need and any integrations. Then compare 12-month total cost including GST and one-time fees.',
          'Price is only one side. A cheaper tool that misses hub scans, POD or branch MIS can cost more in rework and lost shipments than the subscription saves. Read our guide to the best courier management software in India for a feature checklist.',
        ],
        bullets: [
          'Ask for a written price breakdown, not a single number.',
          'Check what happens when you cross the shipment limit mid-month.',
          'Confirm whether trial data carries over to a paid plan.',
          'Ask about lock-in: notice period and data export on exit.',
        ],
      },
    ],
  },
  {
    slug: 'start-courier-franchise-business-india',
    title: 'How to start a courier franchise business in India: costs, setup and software',
    seoTitle: 'Courier Franchise in India: Cost & How to Start (2027)',
    description:
      'A step-by-step guide to starting a courier franchise in India: choosing a brand, investment ranges, space, registrations, daily operations and the software you need to run it.',
    seoDescription:
      'Courier franchise in India: investment from about INR 10,000 to INR 5 lakh, space needed, step-by-step setup, GST, daily operations and software to run it.',
    datePublished: '2026-12-15',
    dateModified: '2026-12-22',
    heroImage: '/images/marketing/web-logistics-hub.jpg',
    keywords: [
      'courier franchise business India',
      'how to start courier franchise',
      'courier franchise cost India',
      'courier business setup India',
      'courier franchise software',
    ],
    answer:
      "To start a courier franchise in India, pick a courier brand whose model fits your area, check its investment and space needs, register your business and GST where required, set up a small counter with a computer, printer and scale, and follow the brand's booking and handover process. Franchise directories in December 2026 list most courier franchises between about INR 10,000 and INR 5 lakh, with 100 to 500 sq ft of space.",
    nextStepLink: { label: 'Courier franchise software', href: '/solutions/courier-franchise' },
    sections: [
      {
        heading: 'Franchise or your own courier brand?',
        paragraphs: [
          "There are two ways into the courier business. A franchise (also called a booking counter, pickup point or channel partner) lets you sell an established brand's network under its rules and rates. Your own brand means you build partner tie-ups, branches and hubs yourself.",
          'A franchise is faster and cheaper to start because the brand brings the network, rates and tracking. Your own brand gives you more control and margin but needs carrier partnerships, hub operations and software from day one. Many operators start as a franchise and later run several franchise points or launch their own network.',
        ],
      },
      {
        heading: 'Step-by-step: starting a courier franchise',
        paragraphs: [],
        bullets: [
          'Study local demand: count nearby shops, offices, online sellers and residential areas that send parcels or documents.',
          'Shortlist two or three courier brands that are strong in your area and in the lanes your customers need.',
          "Compare each brand's investment, space requirement, commission or margin structure, and any monthly targets.",
          "Apply through the brand's official partner or franchise page, and verify any agent or middleman before paying.",
          'Sign the agreement only after reading the terms on territory, payouts, deposits, exit and liability for lost shipments.',
          "Register the business, set up the counter and branding, and complete the brand's training.",
          'Start local marketing: tie-ups with shops and small businesses usually bring steady repeat volume.',
        ],
      },
      {
        heading: 'Investment and space ranges',
        paragraphs: [
          "Courier franchise costs vary by brand and format. On Franchise India's courier and delivery listings (checked December 2026), many pickup-point style franchises were listed between INR 10,000 and INR 50,000, with 80 to 300 sq ft of space. Larger booking counters, including DTDC's listing, were shown at INR 2 lakh to INR 5 lakh with about 200 to 500 sq ft.",
          'Listings change often and some figures come from brand-submitted profiles, so always confirm the current amount, deposits and fees directly with the brand in writing.',
        ],
        table: {
          caption: 'Typical courier franchise formats in India (December 2026 listings)',
          headers: ['Format', 'Listed investment', 'Space'],
          rows: [
            ['Pickup or delivery point', 'About INR 10,000 to INR 50,000', 'About 80 to 200 sq ft'],
            [
              'Booking counter or small franchise',
              'About INR 50,000 to INR 2 lakh',
              'About 100 to 300 sq ft',
            ],
            [
              'Branded franchise office',
              'About INR 2 lakh to INR 5 lakh',
              'About 200 to 500 sq ft',
            ],
          ],
        },
      },
      {
        heading: 'Where the money goes',
        paragraphs: [
          'Beyond any franchise fee or security deposit, budget for the basics of running a counter.',
        ],
        bullets: [
          'Shop rent and deposit in a visible, easy-to-reach location.',
          "Branding and signage as per the brand's guidelines.",
          'Computer, internet connection, label or receipt printer and a digital weighing scale.',
          'Packing material and a small stock of envelopes and boxes.',
          'Staff salary if you hire a counter assistant or pickup boy.',
          'Working capital for the first few months until volume builds.',
        ],
      },
      {
        heading: 'Registrations and paperwork',
        paragraphs: [
          'Requirements depend on your state, business structure and turnover, so check with a local CA before you start. Common items include:',
        ],
        bullets: [
          'PAN and a current bank account in the business name.',
          "Shop and Establishment registration under your state's rules.",
          'GST registration, which brands often ask for and which is mandatory above the turnover threshold.',
          'Udyam (MSME) registration, which is optional but useful for some schemes and loans.',
          'Rent or ownership papers for the premises, plus KYC documents the brand requests.',
        ],
      },
      {
        heading: 'Daily operations of a courier franchise',
        paragraphs: [
          "A typical day follows the same loop: accept bookings at the counter or on pickups, weigh and pack, generate the AWB or docket, collect payment, bag shipments and hand them over to the brand's pickup at cut-off time. Incoming shipments for your area may also need delivery runs and proof of delivery.",
          'Most mistakes happen at booking: wrong PIN codes, unserviceable destinations, wrong weight or missing receiver details. Each one comes back as a delay, an RTO or a customer complaint, so a clean booking process matters more than speed.',
        ],
      },
      {
        heading: 'Software you need to run it',
        paragraphs: [
          "A single franchise counter usually works inside the courier brand's own booking portal. Software becomes your problem when you run several franchise points, work with more than one courier partner, or build your own brand with branches and hubs.",
          'At that stage you need one system for bookings, PIN validation, hub handover, delivery runs, POD and branch-wise MIS, with role-based access so each franchise point sees only its own data. Doorear is logistics management software for courier & 3PL networks built for this multi-branch model; our courier franchise software page shows how head office and franchise points work together.',
        ],
        table: {
          caption: 'Software needs by stage',
          headers: ['Stage', 'What you need'],
          rows: [
            [
              'One franchise counter',
              "The brand's booking portal, a simple daily register or sheet",
            ],
            [
              'Several counters or partners',
              'Central bookings, PIN checks, partner-wise reports, billing',
            ],
            [
              'Own brand with branches and hubs',
              'Full courier operations software: bookings, hubs, delivery runs, POD, MIS, permissions',
            ],
          ],
        },
      },
      {
        heading: 'Mistakes to avoid',
        paragraphs: [],
        bullets: [
          'Paying an unverified agent who claims to sell franchises on behalf of a big brand.',
          'Choosing a brand that is weak in the lanes your customers actually ship to.',
          'Ignoring monthly targets or penalties written into the agreement.',
          'Running bookings on paper, which hides errors until shipments come back.',
          "Expanding to more counters before you have a way to see each one's numbers.",
        ],
      },
    ],
  },
  {
    slug: 'logistics-software-india-types-courier-3pl',
    title:
      'Logistics software in India: types, features and how courier & 3PL companies should choose',
    seoTitle: 'Logistics Software in India: Types & How to Choose (2027)',
    description:
      'A plain guide to logistics software in India: the main types (TMS, WMS, courier operations, shipping aggregators, fleet and last-mile tools), what each does, and how courier and 3PL companies should pick one.',
    seoDescription:
      'Logistics software in India explained: TMS, WMS, courier operations software, shipping aggregators and last-mile tools, what each does, and a checklist for courier and 3PL teams.',
    datePublished: '2026-12-15',
    heroImage: '/images/marketing/hero-logistics.jpg',
    nextStepLink: {
      label: 'Courier management software',
      href: '/solutions/courier-management-software',
    },
    keywords: [
      'logistics software India',
      'logistics software',
      'logistics management software India',
      'logistics application',
      'logistics software for courier companies',
    ],
    answer:
      'Logistics software is any system that plans, runs or records the movement and storage of goods. In India it usually means one of six types: transport management (TMS), warehouse management (WMS), courier operations software, shipping aggregators, last-mile and route tools, or fleet tracking. Courier and 3PL companies with branches and hubs need courier operations software first; the other types solve different problems.',
    sections: [
      {
        heading: 'The six types of logistics software',
        paragraphs: [
          'Most confusion comes from one word covering very different products. A steel plant, an online seller and a courier franchise all buy "logistics software", but they need different things.',
        ],
        table: {
          caption: 'Types of logistics software used in India',
          headers: ['Type', 'What it does', 'Typical buyer'],
          rows: [
            [
              'Transport management system (TMS)',
              'Plans freight, places vehicles, tracks trips and settles freight bills',
              'Manufacturers, shippers and transporters moving truckloads',
            ],
            [
              'Warehouse management system (WMS)',
              'Runs receiving, storage, picking and packing inside a warehouse',
              'Warehouses, fulfilment centres and brands with stock',
            ],
            [
              'Courier operations software',
              'Runs AWB booking, hubs, bags and manifests, delivery runs, POD, MIS and billing across branches',
              'Courier companies, franchise networks and 3PLs',
            ],
            [
              'Shipping aggregator',
              'Compares courier rates and prints labels for orders',
              'Online sellers and D2C brands',
            ],
            [
              'Last-mile and route tools',
              'Plans rider routes and tracks deliveries in the field',
              'Businesses running their own delivery fleet',
            ],
            [
              'Fleet tracking',
              'GPS, fuel and driver tracking for owned vehicles',
              'Fleet owners and transporters',
            ],
          ],
        },
      },
      {
        heading: 'Which type a courier or 3PL company needs',
        paragraphs: [
          'A courier or 3PL network sells movement of many small shipments through its own branches and hubs, often with partner carriers. Its daily problems are booking errors, hub delays, missing manifests, late delivery runs and MIS that arrives a day late. Those are solved by courier operations software, not by a freight TMS or a label tool.',
          'Add other types only when a real need appears: a WMS if you start storing stock for clients, route tools if you run a large own rider fleet, fleet tracking if you own linehaul vehicles.',
        ],
      },
      {
        heading: 'Features checklist for courier and 3PL logistics software',
        paragraphs: [],
        bullets: [
          'AWB or docket booking with PIN serviceability checks.',
          'Hub inward scans, sorting, bags and manifests for each linehaul vehicle.',
          'Delivery runs with rider assignment, OFD status and proof of delivery.',
          'Branch hierarchy and role-based access for franchise points and hubs.',
          'MIS by branch, partner and lane, available during the day, not only at month end.',
          'GST-ready invoicing and accounts.',
          'Partner and carrier management if you work with more than one courier.',
          'Works on a phone for branch and hub staff.',
          'Clear INR pricing and data export if you leave.',
        ],
      },
      {
        heading: 'Logistics software vs logistics application',
        paragraphs: [
          'People also search for a "logistics application" or "courier application". Most of those searches are from people who want to send a parcel, and the results are consumer apps from courier brands. Business software for running a courier network is usually a web application that staff open in a browser. Doorear, for example, can be installed on a phone from the mobile browser and opens like an app, without a Play Store download.',
        ],
      },
      {
        heading: 'Questions to ask before you buy',
        paragraphs: [],
        bullets: [
          'Which of the six types is this product, really? Ask for a demo on your own sample shipments.',
          'Does it model branches, hubs and franchise points, or only one account?',
          'Which courier partners, e-commerce stores and accounting tools does it connect with today?',
          'How is it priced in INR: per user, per shipment, per branch or one-time licence?',
          'How long does rollout take for a network your size, and who trains staff?',
        ],
      },
      {
        heading: 'Where Doorear fits',
        paragraphs: [
          'Doorear is logistics management software for courier & 3PL networks in India. It is courier operations software: bookings, hubs, manifests, delivery runs, branch MIS, GST-ready accounts and optional procurement in one multi-branch workspace. It is not a WMS or a fleet GPS system. See the courier management software page or the pricing page to check fit.',
        ],
      },
    ],
  },
  {
    slug: 'courier-business-excel-vs-software',
    title: 'Running a courier business on Excel vs courier software: when to switch',
    seoTitle: 'Courier Business in Excel vs Software: When to Switch',
    description:
      'Many Indian courier companies start on Excel and WhatsApp. This guide shows where spreadsheets break, the signs it is time to switch, and how to move to courier software without stopping operations.',
    seoDescription:
      'Excel or courier software? See where spreadsheets break for courier and 3PL teams, 7 signs it is time to switch, costs compared, and a safe step-by-step move plan.',
    datePublished: '2026-12-15',
    heroImage: '/images/marketing/web-ops-3.jpg',
    nextStepLink: {
      label: 'Courier management software',
      href: '/solutions/courier-management-software',
    },
    keywords: [
      'courier software vs excel',
      'courier booking excel sheet',
      'courier management system',
      'replace excel logistics software',
      'courier business software India',
    ],
    answer:
      'Excel works for a single courier counter with a few dozen bookings a day. Once you have more than one branch, a hub, several courier partners or staff updating the same sheet, Excel starts losing shipments, duplicating AWBs and delaying MIS. That is usually the point to move to courier management software, branch by branch, with the old sheet running in parallel for a week.',
    sections: [
      {
        heading: 'Why courier businesses start on Excel',
        paragraphs: [
          'Excel is free, everyone knows it and it bends to any process. A new courier office can track bookings, weights, partners and payments in one sheet on day one, and share updates on WhatsApp. For a small, single-location business that is a sensible start.',
        ],
      },
      {
        heading: 'Where spreadsheets break',
        paragraphs: ['The problems appear as soon as more people and places touch the same data.'],
        table: {
          caption: 'Excel vs courier management software',
          headers: ['Task', 'Excel and WhatsApp', 'Courier management software'],
          rows: [
            [
              'Booking',
              'Typed by hand; wrong PINs and duplicate AWBs are common',
              'Form with PIN checks and one AWB per shipment',
            ],
            [
              'Hub and branch updates',
              'Each site keeps its own copy of the sheet',
              'Scans update one shared record',
            ],
            [
              'Bags and manifests',
              'Separate sheets or paper challans',
              'Parcels scanned into bags and onto manifests',
            ],
            [
              'Delivery runs',
              'Rider lists on paper or WhatsApp',
              'Riders assigned in the system, closed with POD',
            ],
            ['MIS', 'Built at night by merging sheets', 'Live by branch, partner and lane'],
            [
              'Access control',
              'Anyone with the file sees everything',
              'Each branch sees only its own data',
            ],
            [
              'Billing',
              'Copied into a billing sheet or tool',
              'GST-ready invoices from the same records',
            ],
          ],
        },
      },
      {
        heading: 'Seven signs it is time to switch',
        paragraphs: [],
        bullets: [
          'You run more than one branch, hub or franchise point.',
          'Two people edit the same sheet and overwrite each other.',
          'Shipments go missing between booking and hub inward, and no one can say where.',
          'Daily MIS takes someone an hour or more to prepare.',
          'Customers call to ask for status because your team cannot answer quickly.',
          'Billing disputes come from wrong weights or missing POD.',
          'You want to add franchise points but cannot control what each one sees.',
        ],
      },
      {
        heading: 'What it costs to switch',
        paragraphs: [
          'Excel looks free, but the cost shows up as staff hours, lost shipments and late billing. Courier software in India ranges from entry plans of a few hundred rupees a month to tens of thousands for large networks. Doorear, for example, has a free 10-day trial, then plans from INR 499 a month (December 2026 prices). Compare that with the salary hours your team spends merging sheets each week.',
        ],
      },
      {
        heading: 'How to move from Excel without stopping work',
        paragraphs: [],
        bullets: [
          'Clean your master data first: branches, courier partners and serviceable PIN codes.',
          'Start with one branch or hub, not the whole network.',
          'Run the new software and the old sheet side by side for about a week.',
          'Compare daily counts: booked, manifested, received, out for delivery, delivered.',
          'Train counter, hub and rider-desk staff on their own screens only.',
          'Switch off the old sheet for that branch once the numbers match, then add the next branch.',
          'Keep an export of the old sheets for reference and audits.',
        ],
      },
      {
        heading: 'When Excel is still fine',
        paragraphs: [
          "If you run one counter, book through a single courier brand's portal and handle a few dozen shipments a day, a well-kept sheet may be enough. Revisit the decision when you add a second branch or partner.",
        ],
      },
    ],
  },
  {
    slug: 'e-way-bill-guide-courier-3pl-india',
    title: 'E-way bill for courier and 3PL companies: a practical guide',
    seoTitle: 'E-Way Bill Rules for Courier & 3PL Companies (2027 Guide)',
    description:
      'What courier and 3PL teams need to know about e-way bills in India: the INR 50,000 rule, Part A and Part B, who generates what, validity by distance, consolidated e-way bills and the documents to carry.',
    seoDescription:
      'E-way bill rules for courier and 3PL teams in India: the INR 50,000 limit, Part A vs Part B, validity by distance, consolidated EWB-02 and documents to carry.',
    datePublished: '2026-12-15',
    heroImage: '/images/marketing/web-ops-1.jpg',
    keywords: [
      'e-way bill for courier',
      'e-way bill rules',
      'e-way bill transporter',
      'consolidated e-way bill',
      'e-way bill validity',
    ],
    answer:
      'Under GST rule 138, an e-way bill is needed when a consignment worth more than INR 50,000 (including tax) is moved. Part A carries the invoice and goods details; Part B carries the vehicle or transport document number. For goods sent through a courier agency or e-commerce operator, the agency may fill Part A. Normal cargo gets one day of validity for every 200 km.',
    sections: [
      {
        heading: 'When an e-way bill is needed',
        paragraphs: [
          'An e-way bill (form GST EWB-01) is required when goods with a consignment value above INR 50,000, including GST and cess, are moved. Inter-state movement to a job worker and inter-state movement of handicraft goods by exempted persons need one whatever the value. Below the limit, it can still be generated voluntarily.',
          'Rules change and some states set their own limits for movement within the state, so check the current rule and your state notification before relying on any number here. This guide is general information, not tax advice; confirm specific cases with your CA.',
          "Sources: CBIC e-way bill rules and Taxmann's summary of rule 138 (updated 8 December 2026).",
        ],
      },
      {
        heading: 'Part A and Part B: who fills what',
        paragraphs: [],
        table: {
          caption: 'E-way bill parts (rule 138 and form GST EWB-01)',
          headers: ['Part', 'What it contains', 'Who fills it'],
          rows: [
            [
              'Part A',
              'GSTIN of supplier and recipient, delivery PIN, invoice or challan number, value, HSN code and reason for transport',
              'The registered person causing the movement, or the transporter on their behalf; for goods sent through a courier agency or e-commerce operator, that agency or operator may fill it',
            ],
            [
              'Part B',
              'Vehicle number for road transport, or the GR, RR, airway bill or bill of lading number',
              'Whoever transports the goods',
            ],
          ],
        },
      },
      {
        heading: 'Validity by distance',
        paragraphs: [
          'For normal cargo, an e-way bill is valid for one day up to 200 km, plus one more day for every additional 200 km. Over-dimensional cargo gets one day for every 20 km. A transporter can extend validity within eight hours of expiry by giving a reason.',
        ],
        table: {
          caption: 'Validity for normal cargo',
          headers: ['Distance', 'Validity'],
          rows: [
            ['Up to 200 km', '1 day'],
            ['201 to 400 km', '2 days'],
            ['401 to 600 km', '3 days'],
            ['Every further 200 km', '1 more day'],
          ],
        },
      },
      {
        heading: 'Consolidated e-way bills for linehaul',
        paragraphs: [
          'Courier and 3PL vehicles usually carry many consignments together. In that case the transporter can generate a consolidated e-way bill (form GST EWB-02) that lists the individual e-way bills on the vehicle. It works like a trip sheet for that vehicle.',
          'Vehicle details in Part B can be left out for movement of up to 50 km within the same state between the consignor and the transporter, or between the transporter and the consignee, which covers many first-mile and last-mile legs.',
        ],
      },
      {
        heading: 'Documents to carry',
        paragraphs: [],
        bullets: [
          'The tax invoice, bill of supply or delivery challan.',
          'The e-way bill, or its number, on paper or in electronic form.',
          'For imports, a copy of the bill of entry.',
        ],
      },
      {
        heading: 'Making it part of daily operations',
        paragraphs: [
          'Most e-way bill problems in courier networks come from missing invoice values at booking and from vehicles leaving the hub without a matching list of consignments. Two habits help: capture invoice value and GSTIN details at booking for high-value B2B shipments, and check that every manifest for a linehaul vehicle matches the e-way bills for the goods on it.',
          'Doorear keeps bookings, bags and manifests for each linehaul vehicle in one record, which makes that daily check easier. E-way bills themselves are generated on the government portal or through your GST software.',
        ],
      },
    ],
  },
  {
    slug: 'docket-number-vs-awb-number-courier',
    title: 'Docket number vs AWB number: what is the difference in courier?',
    seoTitle: 'Docket Number vs AWB Number: Meaning & Difference',
    description:
      'What a docket number and an AWB number mean in Indian courier, how they differ from LR, waybill, MAWB and HAWB numbers, how an AWB number is structured, and how courier teams should manage them.',
    seoDescription:
      'Docket number vs AWB number in courier: meaning, the real difference, AWB format (11 digits), LR and waybill numbers, MAWB vs HAWB, and how to track shipments.',
    datePublished: '2026-12-22',
    heroImage: '/images/marketing/web-ops-4.jpg',
    keywords: [
      'docket number vs AWB number',
      'docket number meaning',
      'what is docket number in courier',
      'AWB number meaning',
      'AWB number format',
      'consignment number',
    ],
    answer:
      'In Indian courier, a docket number and an AWB number usually mean the same thing: the unique number on the booking slip that identifies and tracks one consignment. Strictly, an AWB (air waybill) is the document for goods sent by air, with an 11-digit number set by IATA rules, while "docket" is the everyday name for the consignment note used by surface and road couriers.',
    nextStepLink: {
      label: 'Courier management software',
      href: '/solutions/courier-management-software',
    },
    sections: [
      {
        heading: 'What is a docket number?',
        paragraphs: [
          'A docket is the consignment note a courier fills in when it accepts a shipment. It records the sender, receiver, destination PIN code, number of pieces, weight, declared value and charges. The docket number is the unique serial printed on that note, and it is the number the customer uses to track the shipment.',
          'The word is common at Indian booking counters and with surface and road couriers. Some companies print it on pre-numbered paper slips; others generate it in software at booking and print it as a barcode label.',
        ],
      },
      {
        heading: 'What is an AWB number?',
        paragraphs: [
          'An air waybill (AWB) is the transport document for goods sent by air. It is the contract between the shipper and the airline or its agent, and it travels with the cargo. Each air waybill has an AWB number that is used to book, track and clear the shipment.',
          'In everyday Indian courier and e-commerce use, "AWB number" has become the general word for any courier tracking number, even when the parcel moves by road. That is why customers, sellers and courier staff often use AWB number and docket number for the same thing.',
        ],
      },
      {
        heading: 'Docket number vs AWB number: side by side',
        paragraphs: [],
        table: {
          caption: 'How the two terms are used in India',
          headers: ['Point', 'Docket number', 'AWB number'],
          rows: [
            ['Full form', 'Docket = consignment note', 'Air waybill number'],
            [
              'Strict meaning',
              'Serial of a courier consignment note',
              'Number of an air cargo transport document',
            ],
            [
              'Where you hear it',
              'Booking counters, surface and road couriers',
              'Air cargo, express couriers, e-commerce shipping',
            ],
            [
              'Format',
              'Set by each courier company',
              'Air cargo: 11 digits (3-digit airline prefix + 8 digits)',
            ],
            [
              'Used for',
              'Tracking, POD and billing of one consignment',
              'Tracking, POD and billing; customs and airline handling for air cargo',
            ],
            ['Everyday use', 'Same as tracking number', 'Same as tracking number'],
          ],
        },
      },
      {
        heading: 'How an AWB number is structured',
        paragraphs: [
          "An air cargo AWB number has 11 digits. The first three are the airline's IATA prefix. The next seven are a serial number, and the last digit is a check digit: the remainder when the seven-digit serial is divided by 7. For example, serial 1234567 divided by 7 leaves 5, so the number ends 12345675.",
          'Domestic courier companies do not have to follow this rule for their own tracking numbers. Many use their own length and series, often with letters or a branch code. Source: Australian Border Force, airway bill check digit formula.',
        ],
      },
      {
        heading: 'Other numbers that get mixed up',
        paragraphs: [],
        bullets: [
          'Consignment number or tracking number: plain-language names for the docket or AWB number.',
          'Waybill: the general word for a document that travels with goods; an air waybill is one kind.',
          'LR or GR number: the lorry receipt or goods receipt issued by a road transporter for truck movements.',
          'MAWB and HAWB: a master air waybill is issued by the airline to a consolidator for a combined load; each shipper inside it gets a house air waybill from the consolidator.',
          'Order ID or reference number: the seller or customer number for the order, which is different from the courier number.',
          'E-way bill number: the GST document for moving goods over INR 50,000; its Part B can carry the airway bill or transport document number.',
        ],
      },
      {
        heading: 'How to track a shipment with a docket or AWB number',
        paragraphs: [
          "Enter the number on the courier company's own tracking page or app, or ask the booking branch. If the shipment was sent through an aggregator or a franchise counter, use the number on your receipt with the brand that carries the parcel. If tracking shows nothing, the booking may not be uploaded yet, the number may be mistyped, or it belongs to a different courier.",
        ],
      },
      {
        heading: 'Managing docket and AWB numbers in a courier business',
        paragraphs: [
          'Problems start when numbers come from several places: paper docket books at branches, partner portals for each courier brand and spreadsheets at the hub. Duplicate or skipped numbers, wrong PIN codes and missing weights then show up as delays, disputes and billing gaps.',
          'A simple rule helps: one booking, one number, one record. Book each shipment once with its sender, receiver, PIN, weight and partner, and let every scan, manifest, delivery run and POD attach to that same number.',
          'In Doorear, every booking gets one AWB or docket number at the start, and the same record moves through hub inward, bagging, manifests, delivery runs and POD, so branches, hubs and finance search by one number. See the AWB glossary page for a short definition.',
        ],
      },
    ],
  },
]

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug)
}

export function getAllSlugs(): string[] {
  return blogPosts.map((p) => p.slug)
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const current = getPostBySlug(slug)
  if (!current) return []

  const scored = blogPosts
    .filter((p) => p.slug !== slug)
    .map((p) => {
      const overlap = p.keywords.filter((k) => current.keywords.includes(k)).length
      return { post: p, score: overlap }
    })
    .sort((a, b) => b.score - a.score)

  return scored.slice(0, limit).map((item) => item.post)
}
