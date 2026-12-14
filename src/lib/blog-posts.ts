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
  /** Byline; defaults to "Doorear Team". */
  authorName?: string
  sections: {
    heading: string
    paragraphs: string[]
    bullets?: string[]
    table?: DepthGuideTable
  }[]
}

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
      'Compare a logistics marketplace and operating system with standalone courier management software—when shippers, 3PLs, and transporters should choose Doorear\'s unified model.',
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
          'For a small online seller, that mostly means cheaper labels and less admin. For a courier company or 3PL, it means control: every partner\'s shipments follow the same booking rules, hub process and reporting.',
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
            ['Main user', 'Online sellers and D2C brands', 'Courier companies, franchises, 3PLs, enterprise shippers'],
            ['Main goal', 'Cheapest or fastest label per order', 'Run partner shipments through your own network'],
            ['Branches and hubs', 'Usually not modelled', 'Branch hierarchy, hub inward, sort, bag, manifest'],
            ['Access control', 'One seller account', 'Role-based access per branch and franchise point'],
            ['Reporting', 'Orders and shipments per seller', 'MIS by branch, partner and lane'],
            ['Pricing', 'Pay per shipment, often bundled with freight', 'Software subscription; freight agreed with partners'],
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
    seoTitle:
      'Shipment Tracking Software for B2B Courier Teams',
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
    keywords: ['logistics marketplace India', 'choose logistics software', 'B2B logistics evaluation'],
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
    title: 'How courier networks reduce RTO with booking discipline',
    description:
      'Reduce RTO and invalid routes with PIN validation, serviceable masters, and last-mile accountability on operator software.',
    datePublished: '2026-06-03',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/web-ops-3.jpg',
    keywords: ['reduce RTO courier', 'PIN validation logistics', 'invalid booking prevention'],
    sections: [
      {
        heading: 'Validate before sortation',
        paragraphs: [
          'PIN validation at booking time prevents capacity commits on lanes you cannot serve—reducing RTO noise and hub rework.',
        ],
      },
      {
        heading: 'Align last mile with hub truth',
        paragraphs: [
          'OFD and POD stages should share one consignment record with customer service and billing.',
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
    title: '3PL software rollout in phases: branch pilot playbook',
    description:
      'How to roll out 3PL operations software with a hub pilot, permissions, and success criteria before network-wide deployment.',
    datePublished: '2026-06-06',
    dateModified: '2026-06-04',
    heroImage: '/images/marketing/page-solutions-ai.jpg',
    keywords: ['3PL software rollout', 'logistics software implementation', 'branch pilot'],
    sections: [
      {
        heading: 'Phase 1: hub set and roles',
        paragraphs: [
          'Pick two hubs and one franchise pattern. Define roles for booking, hub supervision, and read-only finance before expanding.',
        ],
      },
      {
        heading: 'Phase 2: booking-to-POD truth',
        paragraphs: [
          'Success means supervisors trust daily MIS—not only go-live checkmarks. Expand branches when exception rates stabilize.',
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
    keywords: ['logistics software RBAC', 'multi tenant logistics security', 'branch scoped access'],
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
      'A buyer\'s guide to courier management software in India: the four types of tools, a feature checklist, pricing ranges in INR, and questions to ask before you buy.',
    seoDescription:
      'Compare courier management software in India for 2027: the 4 types of tools, must-have features, INR pricing ranges and a checklist for courier and 3PL teams.',
    datePublished: '2026-12-14',
    heroImage: '/images/marketing/web-logistics-hub.jpg',
    keywords: [
      'best courier management software India',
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
            ['Courier operations software', 'Courier companies, franchises, 3PLs with branches and hubs', 'AWB booking, hub inward and sorting, manifests, delivery runs, POD, branch MIS, billing'],
            ['Delivery and route management', 'Businesses running their own riders or vans', 'Route planning, rider apps, live tracking, electronic POD'],
            ['D2C shipping aggregators', 'Online sellers and D2C brands', 'Rate comparison across couriers, label printing, NDR and COD handling'],
            ['Enterprise logistics platforms', 'Large shippers and carriers', 'TMS, carrier management, control towers, heavy integrations'],
          ],
        },
      },
      {
        heading: 'Examples of each type',
        paragraphs: [
          'Indian software directories list dozens of tools. On Techjockey\'s courier management software category (checked December 2026), India-built courier operations tools include E Planet Courier Automation, Citta Courier365cloud, Micraft, cTrunk and Gateway. Route and delivery tools such as Track-POD, Tookan and LogiNext Mile appear on SoftwareSuggest\'s courier management list. D2C aggregators and enterprise platforms are usually listed under shipping or logistics software instead.',
          'Doorear is courier operations software: logistics management software for courier & 3PL networks, with bookings, hubs, delivery runs, MIS and procurement in one multi-branch workspace.',
          'Directory listings change often, so treat any list (including this one) as a starting point and check each vendor\'s current product and pricing directly.',
        ],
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
          'Doorear publishes INR pricing: a free plan (2 users, 100 shipments a month), Launch at INR 499 a month, Growth at INR 9,999 a month, Scale at INR 24,999 a month and Enterprise from INR 45,000 a month. Check the pricing page for current limits and add-ons.',
          'Compare total cost, not the headline price: count users, monthly shipments, branches, add-ons, implementation and support.',
        ],
      },
      {
        heading: 'Questions to ask in every demo',
        paragraphs: [],
        bullets: [
          'Can you show a booking moving from counter to hub to POD on your own sample data?',
          'How do branch and franchise permissions work? Can a branch see other branches\' data?',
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
