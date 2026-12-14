export type GlossaryTerm = {
  slug: string
  term: string
  shortDefinition: string
  /** Optional search-result title (H1 stays `term`). */
  metaTitle?: string
  /** Search-result description, 140-160 characters. */
  metaDescription?: string
  definition: string
  relatedSlugs?: string[]
}

export const glossaryTerms: GlossaryTerm[] = [
  {
    slug: 'logistics-operating-system',
    term: 'Logistics Operating System (LOS)',
    shortDefinition:
      'A unified software layer where bookings, hub execution, analytics, and commercial workflows run for a logistics network.',
    metaDescription:
      'A logistics operating system (LOS) runs bookings, hub scans, delivery runs, MIS and billing for a courier or 3PL network in one place. Meaning, examples and LOS vs TMS.',
    definition:
      'A logistics operating system (LOS) is the operational system of record for courier and 3PL networks—bookings, hub handoffs, delivery runs, MIS, roles, and billing context in one tenant. Doorear is built as a LOS for branch-heavy Indian operators, not as a standalone consumer tracking portal.',
    relatedSlugs: ['logistics-marketplace', 'tms'],
  },
  {
    slug: 'logistics-marketplace',
    term: 'Logistics Marketplace',
    shortDefinition:
      'A platform connecting shippers and logistics providers with shared operational discipline.',
    metaTitle: 'What is a Logistics Marketplace? Meaning for India',
    metaDescription:
      'A logistics marketplace connects shippers with couriers, transporters and 3PLs. See how B2B logistics marketplaces work in India and how they differ from courier apps.',
    definition:
      'A logistics marketplace connects demand (shippers, brands, manufacturers) with capacity (couriers, transporters, 3PLs). Doorear combines marketplace positioning with an operator workspace so execution does not fall back to spreadsheets after introductions.',
    relatedSlugs: ['logistics-operating-system', 'courier-aggregator'],
  },
  {
    slug: 'courier-management-software',
    term: 'Courier Management Software',
    shortDefinition: 'Software for courier companies to book, execute, and manage shipments across branches.',
    metaTitle: 'Courier Management Software: Meaning & Features',
    metaDescription:
      'Courier management software helps courier companies book AWBs, run hubs, manage delivery runs, POD and billing across branches. Key features for Indian networks.',
    definition:
      'Courier management software covers forward booking, hub operations, manifests, delivery runs, branch hierarchy, and operational MIS. Doorear targets mid-market Indian networks with GST-oriented billing support and multi-branch RBAC.',
    relatedSlugs: ['multi-branch-courier-software', 'awb'],
  },
  {
    slug: 'multi-branch-courier-software',
    term: 'Multi-Branch Courier Software',
    shortDefinition: 'Courier software where each branch sees scoped bookings, hubs, and KPIs.',
    metaDescription:
      'Multi-branch courier software gives each branch its own bookings, hubs and KPIs while head office sees the whole network. How it works for Indian courier companies.',
    definition:
      'Multi-branch courier software mirrors parent/child branch structures so hub managers, dispatchers, and finance see the right data. Doorear uses branch-scoped users and permissions aligned to real franchise and hub networks.',
    relatedSlugs: ['courier-management-software', 'branch-hierarchy'],
  },
  {
    slug: 'awb',
    term: 'AWB (Air Waybill / Consignment Reference)',
    shortDefinition: 'A structured consignment identifier used in courier booking workflows.',
    metaTitle: 'AWB Number in Courier: Meaning & Full Form',
    metaDescription:
      'AWB (airway bill) is the unique number used to book and track a courier shipment. What an AWB or docket number is, its format, and how courier software uses it.',
    definition:
      'In Indian courier operations, AWB-style orders are the system of record for a consignment. Doorear supports forward booking screens where revisions stay auditable for customer service, hubs, and finance.',
    relatedSlugs: ['shipment-booking', 'shipment-lifecycle'],
  },
  {
    slug: 'shipment-booking',
    term: 'Shipment Booking',
    shortDefinition: 'Creating and revising consignments before hub execution.',
    metaDescription:
      'Shipment booking is creating a consignment with sender, receiver, PIN, weight and AWB before pickup. How courier and 3PL teams book shipments without errors.',
    definition:
      'Shipment booking is the first mile of the operational lifecycle—capture lanes, parties, and service expectations before bags and manifests. Doorear validates serviceable PINs before capacity is committed.',
    relatedSlugs: ['awb', 'serviceable-pin'],
  },
  {
    slug: 'serviceable-pin',
    term: 'Serviceable PIN',
    shortDefinition: 'A destination PIN your network can actually serve before booking is locked.',
    metaDescription:
      'A serviceable PIN is a pincode your courier network can actually deliver to. Why checking PIN serviceability before booking cuts RTO and failed deliveries in India.',
    definition:
      'Serviceable PIN validation uses a location/PIN master so dispatchers do not book lanes you cannot serve—reducing RTO, rescans, and margin leakage. It is a core Doorear discipline for Indian networks.',
    relatedSlugs: ['pin-validation', 'shipment-booking'],
  },
  {
    slug: 'pin-validation',
    term: 'PIN Validation',
    shortDefinition: 'Checking coverage rules before a booking consumes hub capacity.',
    metaDescription:
      'PIN validation checks a destination pincode against your coverage rules before a booking is accepted. How Indian courier networks use it to avoid wrong bookings.',
    definition:
      'PIN validation prevents invalid routes at booking time rather than after sortation. Doorear ties validation to your serviceable location master used by frontline booking teams.',
    relatedSlugs: ['serviceable-pin'],
  },
  {
    slug: 'hub-operations',
    term: 'Hub Operations',
    shortDefinition: 'Sortation, inward processing, and handoffs inside a courier hub.',
    metaDescription:
      'Hub operations cover inward scan, sorting, bagging, manifesting and dispatch inside a courier hub. Key steps, common delays and how software tracks them.',
    definition:
      'Hub operations include inward queues, bagging, manifests, and handoffs to linehaul or last mile. Doorear models stages so supervisors see where freight sits—not only “in transit.”',
    relatedSlugs: ['inward-leg', 'manifest', 'bag'],
  },
  {
    slug: 'inward-leg',
    term: 'Inward Leg',
    shortDefinition: 'Hub processing stage when freight arrives for sortation.',
    metaDescription:
      'The inward leg is when shipments arrive at a courier hub and are scanned in for sorting. Meaning, why inward delays matter and how hub teams track them.',
    definition:
      'An inward leg represents freight entering a hub for processing. Delays here often cause downstream OFD drift—Doorear surfaces inward lag in operational MIS and AI risk signals.',
    relatedSlugs: ['hub-operations', 'delivery-run'],
  },
  {
    slug: 'delivery-run',
    term: 'Delivery Run (OFD)',
    shortDefinition: 'Last-mile execution from hub to proof of delivery.',
    metaDescription:
      'A delivery run (OFD run) is the last-mile trip from hub to customer, ending in proof of delivery. How courier teams plan riders, track OFD and close runs.',
    definition:
      'Delivery runs schedule and track last-mile execution. OFD (out for delivery) progress is a daily KPI for hub supervisors—visible in Doorear operational dashboards.',
    relatedSlugs: ['pod', 'ofd'],
  },
  {
    slug: 'manifest',
    term: 'Manifest',
    shortDefinition: 'A document grouping consignments for a lane or vehicle movement.',
    metaTitle: 'Manifest in Courier: Meaning & Example',
    metaDescription:
      'A courier manifest lists all consignments moving together on a lane or vehicle. Meaning, what it contains, and how manifests link bookings, bags and hubs.',
    definition:
      'Manifests group bags/consignments for linehaul or hub transfers. They make handoffs auditable when something slips between first mile, hub sort, and last mile.',
    relatedSlugs: ['bag', 'hub-operations'],
  },
  {
    slug: 'bag',
    term: 'Bag',
    shortDefinition: 'A physical grouping of consignments moving together between stages.',
    metaDescription:
      'A bag groups consignments that move together between hubs. What bagging means in courier operations, bag tags and how bag scans keep shipments traceable.',
    definition:
      'Bags model how freight is grouped before manifests and linehaul. Doorear ties bags to shipment stages for accountability across hubs.',
    relatedSlugs: ['manifest'],
  },
  {
    slug: 'pod',
    term: 'POD (Proof of Delivery)',
    shortDefinition: 'Confirmation that delivery was completed.',
    metaTitle: 'POD Full Form in Courier: Proof of Delivery',
    metaDescription:
      'POD full form is Proof of Delivery: the signature, OTP or photo that confirms a courier shipment was delivered. Types of POD, why it matters and POD disputes.',
    definition:
      'Proof of delivery closes the shipment lifecycle. Doorear tracks stage progression toward POD so ops and customer service share one story.',
    relatedSlugs: ['delivery-run', 'shipment-lifecycle'],
  },
  {
    slug: 'ofd',
    term: 'OFD (Out for Delivery)',
    shortDefinition: 'Shipments currently on last-mile delivery runs.',
    metaTitle: 'OFD Meaning in Courier: Out for Delivery',
    metaDescription:
      'OFD means Out for Delivery: the shipment has left the hub with a delivery rider and should arrive today. What OFD status means and how courier teams track it.',
    definition:
      'OFD is a core daily metric for courier standups. Doorear MIS highlights OFD progress and drift by branch and lane.',
    relatedSlugs: ['delivery-run'],
  },
  {
    slug: 'shipment-lifecycle',
    term: 'Shipment Lifecycle',
    shortDefinition: 'Stages from booking through hub handoffs to POD.',
    metaDescription:
      'The shipment lifecycle is every stage from booking and pickup to hub scans, line haul, OFD and POD. Each stage explained for Indian courier and 3PL networks.',
    definition:
      'The shipment lifecycle spans booking, bagging, manifests, inward, linehaul, delivery runs, and POD. Doorear uses stage-aware records so AI and supervisors can explain delays.',
    relatedSlugs: ['awb', 'pod'],
  },
  {
    slug: 'logistics-mis',
    term: 'Logistics MIS',
    shortDefinition: 'Management information dashboards for daily courier operations.',
    metaDescription:
      'Logistics MIS is the set of daily reports and dashboards a courier team runs on: bookings, OFD, POD, RTO and revenue by branch. What to track and why.',
    definition:
      'Logistics MIS covers pipeline volume, delays, OFD, and branch throughput for control-room standups. Doorear provides operational dashboards—not only monthly spreadsheet exports.',
    relatedSlugs: ['control-tower', 'supply-chain-visibility'],
  },
  {
    slug: 'control-tower',
    term: 'Control Tower (Logistics)',
    shortDefinition: 'A single view of network health, delays, and exceptions.',
    metaDescription:
      'A logistics control tower is one live view of network health: delays, exceptions and SLA risk across hubs and branches. How courier and 3PL teams use it.',
    definition:
      'A logistics control tower unifies operational signals for leadership and hub heads. Doorear supply chain visibility positioning maps to in-product MIS and exception prioritization.',
    relatedSlugs: ['logistics-mis', 'supply-chain-visibility'],
  },
  {
    slug: 'supply-chain-visibility',
    term: 'Supply Chain Visibility',
    shortDefinition: 'Seeing where freight is and what is at risk across the network.',
    metaDescription:
      'Supply chain visibility means knowing where every shipment is and what is at risk across your network. What it covers and how Indian logistics teams get it.',
    definition:
      'Supply chain visibility for mid-market operators means operational truth in minutes—bookings, hub stages, delays, and branch KPIs. Doorear focuses on B2B execution visibility, not consumer tracking alone.',
    relatedSlugs: ['control-tower', 'logistics-mis'],
  },
  {
    slug: '3pl',
    term: '3PL (Third-Party Logistics)',
    shortDefinition: 'A provider operating logistics on behalf of shippers.',
    metaTitle: '3PL Meaning: Third-Party Logistics in India',
    metaDescription:
      '3PL means third-party logistics: a company that runs warehousing, transport or delivery for shippers. 3PL meaning, examples in India and what 3PL software does.',
    definition:
      '3PL operators run multi-branch networks with mixed hub, partner, and linehaul models. Doorear is positioned for 3PL and courier companies running their own operator workspace.',
    relatedSlugs: ['courier-management-software'],
  },
  {
    slug: 'tms',
    term: 'TMS (Transport Management System)',
    shortDefinition: 'Software focused on transport planning and execution.',
    metaTitle: 'TMS Meaning: Transport Management System',
    metaDescription:
      'TMS full form is Transport Management System: software for planning and running freight movement. What a TMS does and how it differs from courier software.',
    definition:
      'A TMS often emphasizes fleet, routes, and linehaul. Doorear includes transport execution (manifests, inward, delivery runs) inside a broader courier/3PL operating system with marketplace and procurement depth.',
    relatedSlugs: ['logistics-operating-system', 'transport-management'],
  },
  {
    slug: 'transport-management',
    term: 'Transport Management',
    shortDefinition: 'Coordinating linehaul, hubs, and last mile across a network.',
    metaDescription:
      'Transport management is coordinating line haul, hubs and last mile across a logistics network. What it covers for Indian courier and 3PL operators.',
    definition:
      'Transport management in courier networks spans hubs, bags, manifests, and delivery runs—not only trucks. Doorear maps TMS-style execution to branch-heavy Indian operations.',
    relatedSlugs: ['tms', 'hub-operations'],
  },
  {
    slug: 'courier-aggregator',
    term: 'Courier Aggregator (B2B)',
    shortDefinition: 'A platform coordinating multiple courier partners for enterprise shippers or 3PLs.',
    metaTitle: 'What is a Courier Aggregator? Meaning & How It Works',
    metaDescription:
      'A courier aggregator lets a business ship through many courier partners from one platform. How courier aggregators work in India, B2B vs D2C, and key features.',
    definition:
      'B2B courier aggregation is not the same as consumer shipping aggregators. Doorear aggregates partner execution inside an operator workspace with branch hierarchy and MIS—not only rate shopping.',
    relatedSlugs: ['logistics-marketplace', 'multi-carrier-shipping'],
  },
  {
    slug: 'multi-carrier-shipping',
    term: 'Multi-Carrier Shipping',
    shortDefinition: 'Operating multiple logistics partners from one system of record.',
    metaTitle: 'Multi-Carrier Shipping: Meaning & How It Works',
    metaDescription:
      'Multi-carrier shipping means using several courier partners from one system and picking the best one per PIN, weight and SLA. How it works for Indian networks.',
    definition:
      'Multi-carrier shipping requires consistent booking discipline and hub handoffs across partners. Doorear keeps execution and MIS unified while commercial teams negotiate lanes.',
    relatedSlugs: ['courier-aggregator'],
  },
  {
    slug: 'rfq',
    term: 'RFQ (Request for Quotation)',
    shortDefinition: 'A structured procurement request to vendors or partners.',
    metaTitle: 'RFQ Meaning in Logistics: Request for Quotation',
    metaDescription:
      'RFQ (request for quotation) is a formal request asking transporters or couriers to quote for lanes and volumes. How logistics RFQs work and what to include.',
    definition:
      'Logistics RFQs structure vendor collaboration before agreements. Doorear supports RFQ → proposal → agreement flows when procurement modules are enabled.',
    relatedSlugs: ['procurement', 'agreement'],
  },
  {
    slug: 'procurement',
    term: 'Procurement (Logistics)',
    shortDefinition: 'Commercial workflows to buy capacity and services from partners.',
    metaDescription:
      'Logistics procurement is buying transport, courier and warehouse capacity from partners through RFQs, rates and contracts. Steps and tips for Indian shippers.',
    definition:
      'Procurement in logistics includes RFQs, proposals, and agreements—often trapped in email. Doorear optional modules keep commercial artifacts in the same tenant as operations.',
    relatedSlugs: ['rfq', 'agreement'],
  },
  {
    slug: 'agreement',
    term: 'Logistics Agreement',
    shortDefinition: 'Commercial terms governing lanes, SLAs, or partner capacity.',
    metaDescription:
      'A logistics agreement sets lanes, rates, SLAs and capacity between a shipper and a logistics partner. Key clauses and how to track them against real shipments.',
    definition:
      'Agreements should stay visible to ops and finance—not only legal folders. Doorear links agreements to procurement history and operational context when modules are on.',
    relatedSlugs: ['rfq', 'contract-management'],
  },
  {
    slug: 'contract-management',
    term: 'Contract Management (Logistics)',
    shortDefinition: 'Managing commercial contracts alongside operational activity.',
    metaDescription:
      'Logistics contract management means keeping partner contracts, rates and SLAs tied to daily shipments so billing and performance match what was agreed.',
    definition:
      'Contract management for 3PLs includes renewals, SLAs, and lane economics. Doorear agreements module supports commercial records inside the logistics operating system.',
    relatedSlugs: ['agreement'],
  },
  {
    slug: 'gst-logistics-invoicing',
    term: 'GST Logistics Invoicing',
    shortDefinition: 'GST-oriented company and invoicing fields for Indian logistics billing.',
    metaDescription:
      'GST invoicing for logistics covers GSTIN, HSN/SAC codes, tax rates and invoice fields for courier and transport services in India. What your invoices need.',
    definition:
      'GST logistics invoicing software provides structures for tax invoices and vouchers tied to shipment activity—software support, not tax advice. Doorear keeps finance artifacts in the same tenant as ops.',
    relatedSlugs: ['courier-management-software'],
  },
  {
    slug: 'shipment-top-up',
    term: 'Shipment Top-Up',
    shortDefinition: 'Add-on shipment capacity beyond plan allowances.',
    metaDescription:
      'A shipment top-up adds extra shipment capacity beyond your plan\'s allowance. How top-ups work in Doorear and when a courier team needs one.',
    definition:
      'Shipment top-ups let operators add capacity during peaks without immediate tier jumps—transparent economics on the Doorear pricing page.',
    relatedSlugs: ['subscription'],
  },
  {
    slug: 'branch-hierarchy',
    term: 'Branch Hierarchy',
    shortDefinition: 'Parent/child branch structure mirroring a logistics network.',
    metaDescription:
      'Branch hierarchy is the parent and child branch structure of a courier network: head office, regions, hubs and franchise points. Why it matters for access and MIS.',
    definition:
      'Branch hierarchy configures hubs, franchises, and child sites. Doorear scopes users and data to branches so teams see only what they operate.',
    relatedSlugs: ['multi-branch-courier-software'],
  },
  {
    slug: 'rto',
    term: 'RTO (Return to Origin)',
    shortDefinition: 'Consignment returned when delivery cannot be completed.',
    metaTitle: 'RTO Meaning in Courier: Return to Origin',
    metaDescription:
      'RTO full form is Return to Origin: a shipment sent back to the seller after delivery fails. RTO meaning in courier, common causes in India and how to reduce it.',
    definition:
      'RTO rates hurt margin—often linked to bad bookings or coverage gaps. PIN validation and booking discipline reduce RTO drivers upstream.',
    relatedSlugs: ['serviceable-pin'],
  },
]

export function getGlossaryBySlug(slug: string) {
  return glossaryTerms.find((t) => t.slug === slug)
}
