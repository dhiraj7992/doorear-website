/**
 * Long-form "guide" content for pages that rank on page 1-3 for buyer terms
 * but were too thin to win clicks (Search Console, Nov-Dec 2026).
 *
 * Keyed by route path without the leading slash. Each guide opens with a
 * short, quotable answer (for featured snippets and AI answers), then
 * explains the topic for Indian courier and 3PL buyers.
 *
 * Keep claims honest: describe what Doorear does today and point to sales
 * for deployment-specific integrations, as the rest of the site does.
 */

export type DepthGuideTable = {
  caption: string
  headers: string[]
  rows: string[][]
}

export type DepthGuideSection = {
  heading: string
  paragraphs: string[]
  bullets?: string[]
  table?: DepthGuideTable
}

export type DepthGuide = {
  /** Section heading shown above the quick answer. */
  title: string
  /** 2-3 sentence plain answer shown first. */
  answer: string
  sections: DepthGuideSection[]
}

export const depthGuides: Record<string, DepthGuide> = {
  'glossary/multi-carrier-shipping': {
    title: 'Multi-carrier shipping explained',
    answer:
      "Multi-carrier shipping means sending shipments through more than one courier or logistics partner while managing them from a single system. Instead of logging into each partner's portal, the business books, tracks and reports on every partner's shipments in one place, and chooses a partner per lane, PIN code, weight or service level.",
    sections: [
      {
        heading: 'How multi-carrier shipping works',
        paragraphs: [
          'Every shipment is booked once with its sender, receiver, PIN code, weight and chosen partner, and gets one AWB or docket number. From there it moves through pickup, hub, linehaul and delivery, and every status lands on the same record whichever partner carries it.',
        ],
        bullets: [
          'One booking screen for all partners.',
          'Serviceable PIN lists per partner, checked before booking.',
          'One status history per shipment, from booking to proof of delivery.',
          'Reports that compare partners on the same numbers.',
        ],
      },
      {
        heading: 'Why businesses use more than one carrier',
        paragraphs: [],
        table: {
          caption: 'Benefits and trade-offs of multi-carrier shipping',
          headers: ['Benefit', 'Trade-off to manage'],
          rows: [
            [
              'Wider PIN coverage than any one partner',
              'Different serviceable lists to keep up to date',
            ],
            ['Backup when one partner is delayed or full', 'Staff must know which partner to pick'],
            [
              'Better rates or service on specific lanes',
              'Rates and contracts to compare and renew',
            ],
            ['Less dependence on a single partner', 'More partners to reconcile in billing'],
          ],
        },
      },
      {
        heading: 'Multi-carrier shipping for sellers vs courier networks',
        paragraphs: [
          'For an online seller, multi-carrier shipping usually means a shipping aggregator that compares rates and prints labels. For a courier company or 3PL, it means running partner shipments through its own branches and hubs, with bags, manifests, delivery runs and MIS. Doorear is built for the second case: see the multi-carrier shipping solution page for how it works for courier and 3PL networks.',
        ],
      },
    ],
  },
  'glossary/pod': {
    title: 'Proof of delivery (POD) in courier operations',
    answer:
      'POD, or proof of delivery, is the record that a shipment reached the right receiver. It can be a signature, a name and time, an OTP, a photo or a stamped copy of the delivery sheet, depending on the courier and the client. POD closes the shipment lifecycle and is what billing, claims and customer service rely on.',
    sections: [
      {
        heading: 'Common types of POD',
        paragraphs: [],
        table: {
          caption: 'POD types used by Indian courier networks',
          headers: ['Type', 'How it works', 'Typical use'],
          rows: [
            [
              'Paper POD',
              'Receiver signs a delivery sheet or a copy of the docket',
              'B2B and document shipments',
            ],
            [
              'Electronic signature',
              "Receiver signs on the rider's phone",
              'Last-mile delivery with a rider app',
            ],
            [
              'OTP',
              'Receiver shares a one-time code sent to their phone',
              'High-value or e-commerce shipments',
            ],
            [
              'Photo',
              'Rider photographs the parcel at the door or with the receiver',
              'Contactless delivery',
            ],
          ],
        },
      },
      {
        heading: 'Why POD matters',
        paragraphs: [],
        bullets: [
          'It proves the shipment was delivered if a customer disputes it.',
          'Billing and COD remittance depend on it.',
          'It closes the delivery run, so the next day starts with a clean pending list.',
          'Missing POD is a common cause of month-end disputes between shippers, couriers and partners.',
        ],
      },
      {
        heading: 'POD in Doorear',
        paragraphs: [
          'In Doorear, each delivery run is closed with proof of delivery on the same shipment record as the booking, bag, manifest and OFD status. Operations, customer service and finance see the same POD status. The exact POD method used for your riders is set up per deployment, so confirm it with our team.',
        ],
      },
    ],
  },
  'locations/hyderabad': {
    title: 'Courier and logistics software for Hyderabad networks',
    answer:
      'Hyderabad courier and 3PL teams run multi-branch fulfilment across the city and regional linehaul across Telangana and neighbouring states. Doorear gives them one system for AWB booking, PIN checks, hub scans, bags and manifests, delivery runs, POD and branch-wise MIS.',
    sections: [
      {
        heading: 'What Hyderabad operators deal with',
        paragraphs: [
          'Hyderabad networks often combine city delivery branches with linehaul to other Telangana districts and to Andhra Pradesh, Karnataka and Maharashtra. That means many manifests and handoffs between hubs, and a need to know quickly where a shipment is stuck.',
        ],
        bullets: [
          'Booking, bagging, manifests and delivery updates kept in separate tools.',
          'Hub teams and central operations needing different levels of access.',
          "SLA tracking that depends on knowing each shipment's stage.",
        ],
      },
      {
        heading: 'How Doorear helps Hyderabad networks',
        paragraphs: [
          'Each hub and branch is set up in the branch hierarchy with its own users and roles. Bookings are checked against serviceable PINs, parcels are scanned into bags and onto manifests for each linehaul vehicle, and destination branches sort by route, assign riders and close runs with POD. Leaders see booked, manifested, received, OFD and delivered counts by branch.',
        ],
      },
      {
        heading: 'Getting started',
        paragraphs: [
          'Start with one hub and the branches it feeds, run your old process in parallel for about a week, and add the rest of the network once daily numbers match. Book a demo to map your branches and PIN coverage.',
        ],
      },
    ],
  },
  'locations/chennai': {
    title: 'Courier and logistics software for Chennai networks',
    answer:
      'Chennai courier and 3PL teams manage city deliveries, intercity routes across Tamil Nadu and hub-to-hub linehaul along busy southern corridors. Doorear gives them one system for booking, PIN checks, hub scans, manifests, delivery runs, POD and branch MIS, so every route follows the same process.',
    sections: [
      {
        heading: 'What Chennai operators deal with',
        paragraphs: [
          'Chennai networks serve the city and its industrial belts while moving shipments to other Tamil Nadu cities and neighbouring states. Different branches often follow different routines, which makes hub-to-hub handoffs and daily reporting hard to standardise.',
        ],
        bullets: [
          'Different processes across city and intercity routes.',
          'Hub-to-hub handoffs that are hard to verify without manifests.',
          'Daily MIS prepared by hand from several branches.',
        ],
      },
      {
        heading: 'How Doorear helps Chennai networks',
        paragraphs: [
          'Doorear gives every branch the same booking, hub and delivery flow. Shipments are scanned into bags and manifests for each linehaul vehicle, received at the destination hub, sorted by route and closed with POD. Branch hierarchy keeps each site to its own data, while head office sees the whole network.',
        ],
      },
      {
        heading: 'Getting started',
        paragraphs: [
          'Most teams start with one Chennai hub and its branches, compare daily counts with their old reports, and then add intercity branches in batches. Book a demo to plan your rollout.',
        ],
      },
    ],
  },
  'features/shipment-tracking': {
    title: 'Courier tracking software: what operators should track',
    answer:
      'Courier tracking software records where every shipment is in the network: booked, received at hub, bagged and manifested, in transit, received at destination, out for delivery and delivered with proof. For a courier or 3PL company, good tracking software is fed by real scans from hubs and branches, so customer service, dispatch and head office all see the same status.',
    sections: [
      {
        heading: 'Customer tracking vs operator tracking',
        paragraphs: [
          'Most "tracking software" results are tracking pages for online sellers or tools that read courier status from many carriers. A courier company needs the other side: the internal record that creates those statuses in the first place.',
        ],
        table: {
          caption: 'Two kinds of tracking software',
          headers: ['Question', 'Seller tracking tool', 'Operator tracking (Doorear)'],
          rows: [
            [
              'Who uses it',
              'Online sellers and their customers',
              'Courier companies, franchises and 3PLs',
            ],
            [
              'Where status comes from',
              'Carrier updates read from outside',
              'Scans and actions inside your own hubs and branches',
            ],
            [
              'What it shows',
              'Latest status per order',
              'Every stage, with branch, manifest and delivery run',
            ],
            ['Main use', 'Fewer "where is my order" calls', 'Find delays early and fix them'],
          ],
        },
      },
      {
        heading: 'Stages Doorear tracks for each AWB',
        paragraphs: [],
        bullets: [
          'Booked at a branch, after the PIN serviceability check.',
          'Scanned into a bag and added to a manifest at the origin hub.',
          'Inward at the destination hub or branch.',
          'Sorted by route and assigned to a rider: out for delivery (OFD).',
          'Delivered, with proof of delivery (POD).',
        ],
      },
      {
        heading: 'Using tracking data every day',
        paragraphs: [
          'Tracking is most useful when someone acts on it. Doorear MIS tabs for bookings, manifests, received, OFD and deliveries show where shipments are stuck, by branch, so the morning stand-up starts with a list instead of phone calls.',
        ],
      },
      {
        heading: 'Customer-facing tracking',
        paragraphs: [
          'Doorear is operator-first. Customer-facing tracking pages and notifications depend on your deployment, so confirm the scope with our team during the demo.',
        ],
      },
    ],
  },
  'solutions/courier-management-software': {
    title: 'Courier management software: a guide for Indian courier networks',
    answer:
      'Courier management software is the system a courier company uses to book shipments, move them through hubs and delivery runs, prove delivery and report on the network. For Indian courier companies, franchise networks and 3PLs, it should cover AWB booking, PIN checks, hub scans, manifests, OFD and POD, branch MIS and GST-ready billing in one place.',
    sections: [
      {
        heading: 'What courier management software does',
        paragraphs: [
          'A courier business runs the same loop every day: book, pick up, scan into the hub, bag and manifest, send on linehaul, receive at the destination, sort, deliver, prove delivery and bill. Courier management software keeps every step on one shipment record, so the counter, the hub, the delivery branch and head office all see the same status.',
          'Without it, each team keeps its own register or sheet, and the numbers only meet at the end of the day, if at all.',
        ],
      },
      {
        heading: 'Doorear features by stage',
        paragraphs: [],
        table: {
          caption: 'How Doorear covers the courier shipment lifecycle',
          headers: ['Stage', 'What Doorear records'],
          rows: [
            ['Booking', 'AWB-style forward booking with sender, receiver, PIN, weight and partner'],
            ['PIN check', 'Serviceable PIN validation before a booking is accepted'],
            ['Origin hub', 'Inward scan, bagging and a manifest for each linehaul vehicle'],
            ['Destination branch', 'Bag inward scan, sorting by route and rider assignment'],
            [
              'Delivery',
              'Delivery runs with out-for-delivery (OFD) status and proof of delivery (POD)',
            ],
            [
              'Reporting',
              'MIS tabs for bookings, manifests, received, OFD and deliveries by branch',
            ],
            ['Accounts', 'GST-oriented invoicing and accounts in the same workspace'],
            ['Access', 'Branch hierarchy with role-based access for franchise points and hubs'],
          ],
        },
      },
      {
        heading: 'Who it is for',
        paragraphs: [
          'Doorear is built for businesses that run their own branches and hubs and work with courier partners.',
        ],
        bullets: [
          'Courier companies with booking counters, hubs and delivery branches.',
          'Courier franchise networks where head office needs MIS for every franchise point.',
          '3PLs and logistics companies that move B2B shipments across partners.',
          'Enterprise shippers that run their own dispatch and branch network.',
        ],
      },
      {
        heading: 'Courier management app on mobile',
        paragraphs: [
          'Branch staff and hub teams often work from a phone. Doorear can be installed on a phone from the mobile browser and then opens like an app, with no separate Play Store or App Store download. Updates reach every user at once, because there is no app version to keep in step.',
        ],
      },
      {
        heading: 'Pricing',
        paragraphs: [
          'Doorear publishes INR pricing: a free 10-day trial, Launch at INR 499 a month, Growth at INR 9,999 a month, Scale at INR 24,999 a month and Enterprise from INR 45,000 a month. Plans differ by included users and shipments, with add-ons for extra users, shipment top-ups and support tiers. See the pricing page for current limits, or read our guide to courier software pricing in India.',
        ],
      },
      {
        heading: 'Courier management software vs other tools',
        paragraphs: [
          'Searches for courier software mix four different kinds of product. Pick the type before comparing vendors.',
        ],
        table: {
          caption: 'Which type of tool fits which business',
          headers: ['Type', 'Best for', 'Main job'],
          rows: [
            [
              'Courier management software (Doorear)',
              'Courier companies, franchises, 3PLs',
              'Run bookings, hubs, delivery runs, MIS and billing across branches',
            ],
            [
              'Shipping aggregator',
              'Online sellers and D2C brands',
              'Compare courier rates and print labels',
            ],
            [
              'Route and delivery app',
              'Businesses with their own rider fleet',
              'Plan routes and track riders',
            ],
            [
              'Transport management system (TMS)',
              'Shippers moving truckloads',
              'Plan freight, vehicles and freight bills',
            ],
          ],
        },
      },
      {
        heading: 'Getting started',
        paragraphs: [
          'Most networks start with one hub and the branches it serves, run the old process in parallel for a week, and expand once daily MIS matches their own numbers. Start a free trial or book a demo to map your branches, partners and PIN coverage.',
        ],
      },
    ],
  },
  'features/dispatch-management': {
    title: 'Courier dispatch management: how outbound and delivery dispatch work',
    answer:
      'Dispatch management in a courier network covers two moments: shipments leaving the origin hub on a manifest for linehaul, and shipments leaving the destination branch with a rider for delivery. Doorear records both, so teams know what left, on which vehicle, with which rider and when, and can close each run with proof of delivery.',
    sections: [
      {
        heading: 'Outbound dispatch at the origin hub',
        paragraphs: [
          'Every parcel is scanned into a bag and the bag is added to a manifest for the linehaul vehicle. The manifest is the dispatch record: it tells the origin branch exactly what left and when, and tells the destination what to expect.',
        ],
        bullets: [
          'Scan each parcel into a bag, so nothing is loaded without a record.',
          'Attach bags to a manifest for each vehicle or lane.',
          'See manifests in MIS next to bookings, so gaps show up the same day.',
        ],
      },
      {
        heading: 'Delivery dispatch at the destination branch',
        paragraphs: [
          'When the vehicle arrives, the destination branch scans the bag in, sorts parcels by route and assigns a rider for out-for-delivery, all in the same system. Each delivery run is closed with proof of delivery, so the next morning starts from an accurate list of what is still pending.',
        ],
      },
      {
        heading: 'Dispatch numbers to review every day',
        paragraphs: [],
        table: {
          caption: 'Daily dispatch checks in Doorear MIS',
          headers: ['Check', 'Why it matters'],
          rows: [
            ['Booked but not manifested', 'Shipments stuck at origin before linehaul'],
            ['Manifested but not received', 'Bags delayed or missing in transit'],
            ['Received but not out for delivery', 'Sorting or rider shortage at the branch'],
            ['Out for delivery but not delivered', 'Failed attempts that need follow-up or RTO'],
          ],
        },
      },
      {
        heading: 'Dispatch software vs route optimisation',
        paragraphs: [
          'Route optimisation tools plan the stop order for a fleet of riders or vans. Courier dispatch software keeps the record of what was sent, by whom and when, across hubs and branches. Doorear focuses on that dispatch record, rider assignment, OFD and POD. Large own fleets that need automated route planning should confirm that need with our team.',
        ],
      },
    ],
  },
  'solutions/transport-management': {
    title: 'Transport management software for courier and 3PL networks in India',
    answer:
      'Transport management software (TMS) plans and records how goods move between locations: bookings, vehicles, linehaul legs, delivery and freight paperwork. For courier and 3PL networks, the TMS has to work at shipment and bag level, with hubs, manifests, delivery runs and branch MIS. Doorear covers that courier-style transport flow in one workspace.',
    sections: [
      {
        heading: 'Two kinds of TMS',
        paragraphs: [
          'Most TMS products in India are built for shippers and transporters moving full or part truckloads: indents, vehicle placement, trip tracking and freight bills. Courier and 3PL networks move thousands of small shipments through hubs, so they need a TMS that tracks each AWB through bags, manifests and delivery runs.',
        ],
        table: {
          caption: 'Freight TMS vs courier-style TMS',
          headers: ['Question', 'Freight TMS', 'Courier and 3PL TMS (Doorear)'],
          rows: [
            ['Unit of work', 'Trip or truckload', 'Shipment (AWB), bag and manifest'],
            [
              'Main users',
              'Shippers, transporters, plant logistics',
              'Courier companies, franchises, 3PLs',
            ],
            [
              'Key stages',
              'Indent, placement, in-transit, delivery',
              'Booking, hub inward, bag, manifest, linehaul, OFD, POD',
            ],
            ['Network', 'Plants, depots, customers', 'Branches, hubs, franchise points, partners'],
            ['Reporting', 'Trip cost and on-time delivery', 'Branch, partner and lane MIS'],
          ],
        },
      },
      {
        heading: 'What Doorear covers',
        paragraphs: [],
        bullets: [
          'Forward booking with PIN validation before a shipment enters the network.',
          'Bags, manifests and inward legs for every linehaul movement between hubs.',
          'Delivery runs with OFD status and POD at the destination branch.',
          'Branch hierarchy and role-based access across hubs and franchise points.',
          'Operational MIS and GST-oriented accounts in the same tenant.',
        ],
      },
      {
        heading: 'When a freight TMS fits better',
        paragraphs: [
          'If most of your volume is full truckloads from plants to distributors, with indents, vehicle placement and freight settlement at the centre, a freight TMS may suit you better. If you run hubs, branches and thousands of shipments a day, a courier-style TMS like Doorear fits. Read our comparison of courier software and TMS for more detail.',
        ],
      },
    ],
  },
  'solutions/courier-aggregation': {
    title: 'Courier aggregator software: a guide for Indian B2B networks',
    answer:
      'A courier aggregator is a platform that lets one business ship through several courier partners from a single system instead of logging into each partner separately. For B2B courier companies and 3PLs in India, courier aggregator software also has to run the operations behind those bookings: AWBs, hub scans, manifests, delivery runs and branch-wise MIS.',
    sections: [
      {
        heading: 'How a courier aggregator works',
        paragraphs: [
          'Every shipment is booked once in the aggregator. The platform records sender and receiver details, the destination PIN, weight and the courier partner that will carry it, and gives the shipment one AWB or docket number. From there, the same record moves through pickup, hub inward, sorting, bagging, line haul, out for delivery (OFD) and proof of delivery (POD).',
          "Because every partner's shipments sit in the same system, operations and finance teams see one list of consignments, one set of delays and one set of numbers, rather than stitching together exports from five partner portals.",
        ],
      },
      {
        heading: 'B2B courier aggregation vs consumer shipping apps',
        paragraphs: [
          'Most results for "courier aggregator" in India are D2C shipping apps built for online sellers who want to buy a label at the lowest rate. A courier company, franchise network or 3PL has a different problem: it already has partners and branches, and needs to control how work flows between them.',
        ],
        table: {
          caption: 'Consumer shipping aggregator vs B2B courier aggregator software',
          headers: ['Question', 'D2C shipping app', 'B2B courier aggregator (Doorear)'],
          rows: [
            [
              'Who uses it',
              'Online sellers buying labels',
              'Courier companies, franchises, 3PLs, enterprise shippers',
            ],
            [
              'Main job',
              'Compare rates and print a label',
              'Run bookings, hubs, delivery runs and MIS across partners',
            ],
            [
              'Branches and roles',
              'Usually one account',
              'Branch hierarchy with role-based access',
            ],
            ['Hub operations', 'Not covered', 'Inward, sort, bag, manifest, OFD and POD stages'],
            ['Reporting', 'Shipment list per seller', 'Network MIS by branch, partner and lane'],
          ],
        },
      },
      {
        heading: 'Features to look for in courier aggregator software',
        paragraphs: [
          'When you compare courier aggregator software for an Indian network, check that it covers the full shipment lifecycle and not only the booking screen.',
        ],
        bullets: [
          'One AWB record per shipment, with revisions kept in history.',
          'Serviceable PIN checks before a booking is accepted, so hubs do not receive shipments no partner can deliver.',
          'Hub workflows: inward scan, sorting, bagging and manifests per lane or vehicle.',
          'Delivery runs with OFD status and POD capture.',
          'Branch hierarchy and role-based access, so a franchise point sees only its own bookings.',
          'MIS dashboards that compare branches, partners and lanes on the same numbers.',
          'GST-ready invoicing fields for Indian billing.',
        ],
      },
      {
        heading: 'How Doorear handles courier aggregation',
        paragraphs: [
          'Doorear is logistics management software for courier and 3PL networks. Partner carriers are set up inside one workspace, and every branch books, scans and delivers on the same consignment record. Supervisors see inward queues, OFD progress and delays across partners, and finance sees shipment activity next to billing when the accounts module is enabled.',
          'Doorear focuses on execution and visibility. Commercial decisions such as which partner gets which lane stay with your procurement and operations leaders. Partner integrations vary by deployment, so confirm the partners you use with the Doorear team during the demo.',
        ],
      },
      {
        heading: 'When a courier aggregator makes sense',
        paragraphs: [
          'A courier aggregator platform pays off once you work with two or more courier partners, run more than one branch or hub, or spend hours each week reconciling partner reports in Excel. If you ship a handful of parcels a day through one partner, a simple shipping app is usually enough.',
        ],
      },
    ],
  },

  'solutions/courier-franchise': {
    title: 'Courier franchise software: running many branches as one network',
    answer:
      'Courier franchise software lets a courier brand run all of its franchise branches, hubs and head office on one system. Each franchise point books and delivers its own shipments, while head office sees bookings, delays and MIS for the whole network and controls who can see what.',
    sections: [
      {
        heading: 'Why franchise networks outgrow Excel and WhatsApp',
        paragraphs: [
          'Most Indian courier franchise networks start with each branch keeping its own register or spreadsheet and sharing updates on WhatsApp. That works for a few branches. As the network grows, head office loses track of volumes, hubs receive bookings for PINs nobody can serve, and billing disputes between franchise points and head office take days to settle.',
        ],
        bullets: [
          'Bookings made at franchise counters skip validation and create rework at the hub.',
          'Head office gets MIS late, often a day or a week after problems start.',
          'Franchise staff can see data from other territories when access is not controlled.',
          'Volume and billing numbers differ between the branch and head office.',
        ],
      },
      {
        heading: 'What courier franchise software should do',
        paragraphs: [
          'Good franchise software mirrors how the network is actually organised: head office, regions, hubs and franchise points, each with the right access.',
        ],
        table: {
          caption: 'Who needs what in a courier franchise network',
          headers: ['Role', 'Needs from the software'],
          rows: [
            [
              'Franchise counter staff',
              'Fast AWB booking with PIN checks, own-branch shipment list',
            ],
            ['Hub supervisor', 'Inward queue, sorting, bagging, manifests, delivery runs'],
            ['Franchise owner', 'Own volumes, OFD and POD status, pending issues'],
            ['Head office operations', 'Network MIS by branch and lane, recurring delays'],
            ['Head office finance', 'Shipment counts per branch for billing and settlement'],
          ],
        },
      },
      {
        heading: 'How Doorear supports courier franchises',
        paragraphs: [
          'Doorear models a branch hierarchy, so every franchise point is a branch with its own users and permissions. Franchise users book shipments with serviceable PIN validation, hubs run inward and delivery stages on the same record, and central roles see network-wide dashboards for throughput, OFD and delay lanes.',
          'Shipment allowances and top-ups apply at the tenant level. Billing may be handled offline depending on the deployment; the pricing page and the Doorear team explain how this works for your network.',
        ],
      },
      {
        heading: 'Rolling out franchise software without disrupting branches',
        paragraphs: [
          'Start with one hub and two or three franchise points, run them in parallel with the old process for a week or two, then add branches in batches. Set up roles before go-live so every user sees only their own territory from day one.',
        ],
        bullets: [
          'Map your branch hierarchy and the PINs each hub serves.',
          'Create roles for counter staff, hub supervisors, franchise owners and head office.',
          'Pilot with one hub and a few franchise points.',
          'Compare daily MIS with the old reports until the numbers match.',
          'Add the remaining branches region by region.',
        ],
      },
    ],
  },

  'solutions/multi-carrier-shipping': {
    title: 'Multi carrier shipping in India: how it works for courier and 3PL teams',
    answer:
      'Multi carrier shipping means running shipments through several courier or transport partners from one system, with one record per shipment no matter which partner carries it. For Indian courier and 3PL networks, multi carrier shipping software keeps bookings, PIN coverage, hub scans, delivery status and MIS for every partner in the same place.',
    sections: [
      {
        heading: 'Why Indian networks use more than one carrier',
        paragraphs: [
          'No single partner serves every PIN code in India equally well. Networks add partners for regional coverage, for heavier or B2B consignments, for backup during festive peaks, or because a key customer asks for a specific courier. The trouble starts when each partner has its own portal, its own status names and its own reports.',
        ],
      },
      {
        heading: 'Common problems without one system',
        paragraphs: [],
        bullets: [
          'Bookings for the same customer split across several partner portals.',
          'Hub teams lose sight of shipments when they move between partner lanes.',
          'Different status names for the same stage make delay reports unreliable.',
          'Bookings are accepted for PINs a partner does not serve, which ends in RTO.',
          'Finance reconciles partner invoices against spreadsheets.',
        ],
      },
      {
        heading: 'What to look for in multi carrier shipping software',
        paragraphs: [
          'Check how the software handles the work after booking, not only the booking itself.',
        ],
        table: {
          caption: 'Multi carrier shipping software checklist',
          headers: ['Capability', 'Why it matters'],
          rows: [
            ['One AWB record per shipment', 'CS, hubs and finance look at the same history'],
            [
              'Serviceable PIN validation per partner',
              'Stops bookings that no partner can deliver',
            ],
            [
              'Common lifecycle stages',
              'Booking, inward, bag, manifest, OFD and POD mean the same thing for every partner',
            ],
            ['Branch and role access', 'Each hub or branch sees only its consignments'],
            ['Partner-wise MIS', 'Compare delays and volumes across partners on one dashboard'],
            [
              'Integrations',
              'Check which partners connect directly; this varies by vendor and deployment',
            ],
          ],
        },
      },
      {
        heading: 'How Doorear handles multi carrier shipping',
        paragraphs: [
          'In Doorear every partner shares one booking and execution model. A shipment keeps one AWB story from booking to POD, PIN validation and role-based booking rules stop bad routes before sortation, and branch-scoped users see the right consignments for their hub or lane. Shipment top-ups and branch throughput views help during festive and sale peaks.',
          'Lane economics, such as which partner gets which route, stay with your commercial team. Carrier integrations depend on the deployment, so confirm your partners with the Doorear team.',
        ],
      },
    ],
  },

  'solutions/last-mile-delivery': {
    title: 'Last mile delivery software in India: from hub to proof of delivery',
    answer:
      "Last mile delivery software manages the final leg of a shipment, from the delivery hub to the customer's door. For Indian courier and 3PL networks it should cover delivery runs, out for delivery (OFD) status, proof of delivery (POD), failed attempts and returns, and show supervisors how each branch is performing that day.",
    sections: [
      {
        heading: 'What happens in the last mile',
        paragraphs: [
          'The last mile starts when a shipment reaches the delivery hub. It is scanned in, sorted by area, assigned to a delivery run, and goes out for delivery with a rider. The run ends with a POD for each delivered shipment, and an attempt reason for each one that could not be delivered.',
        ],
        table: {
          caption: 'Last mile stages and what to track',
          headers: ['Stage', 'What to track'],
          rows: [
            ['Hub inward', 'Shipments received vs expected, time in queue'],
            ['Sort and assign', 'Shipments per area and per delivery run'],
            ['Out for delivery (OFD)', 'Shipments out, by rider and branch'],
            ['Delivered (POD)', 'POD captured, time of delivery'],
            ['Undelivered / NDR', 'Attempt reason, re-attempt or return decision'],
            ['RTO', 'Shipments returning to origin and why'],
          ],
        },
      },
      {
        heading: 'Why last mile is the hardest leg in India',
        paragraphs: [
          'Incomplete addresses, wrong or unserviceable PIN codes, customers who are not available, cash on delivery and dense city traffic all land in the last mile. Most of these problems start earlier, at booking, which is why last mile software works best when it is connected to booking and hub data instead of being a separate app.',
        ],
      },
      {
        heading: 'Features to look for',
        paragraphs: [],
        bullets: [
          'Delivery runs linked to the same shipment record as booking and hub scans.',
          'Live OFD counts by branch, so supervisors see problems before customers call.',
          'POD capture as part of the shipment lifecycle.',
          'Attempt reasons for failed deliveries, to spot patterns by area or rider.',
          'Serviceable PIN checks at booking, so the last mile does not inherit bad bookings.',
          'MIS for OFD, delays and branch throughput during peak seasons.',
        ],
      },
      {
        heading: 'How Doorear handles the last mile',
        paragraphs: [
          'Doorear connects hub sort to delivery runs, OFD and POD on one stage-aware shipment lifecycle. Supervisors get branch-wise dashboards for OFD progress and delays, and PIN validation upstream keeps unserviceable bookings out of the delivery queue.',
          'Field workflows for POD capture and customer-facing tracking differ by deployment; confirm what you need with the Doorear team.',
        ],
      },
      {
        heading: 'Last mile metrics worth reviewing daily',
        paragraphs: [
          'A short daily standup on a few numbers catches most last mile problems early: shipments received vs expected at each hub, OFD count by branch, delivered vs attempted, top attempt failure reasons, and shipments stuck in the hub for more than a day.',
        ],
      },
    ],
  },

  'glossary/logistics-marketplace': {
    title: 'Logistics marketplace in India: meaning and examples',
    answer:
      'A logistics marketplace is a platform where businesses that need to move goods (shippers) find and work with businesses that move them (couriers, transporters and 3PLs). In India, B2B logistics marketplaces connect manufacturers, distributors and eCommerce brands with logistics providers, and the better ones also give both sides a shared system to run the shipments.',
    sections: [
      {
        heading: 'Types of logistics marketplaces',
        paragraphs: [],
        table: {
          caption: 'Common logistics marketplace models',
          headers: ['Model', 'What it connects', 'Typical use'],
          rows: [
            [
              'Freight / truck marketplace',
              'Shippers with truck owners and fleet operators',
              'Full or part truckloads between cities',
            ],
            [
              'Courier aggregator',
              'Sellers with several courier companies',
              'Parcel shipping for online sellers',
            ],
            [
              'B2B logistics marketplace',
              'Manufacturers, distributors and brands with couriers, transporters and 3PLs',
              'Ongoing B2B supply chain work, RFQs and contracts',
            ],
          ],
        },
      },
      {
        heading: 'Logistics marketplace vs logistics software',
        paragraphs: [
          'A pure marketplace stops at the introduction: it helps you find a provider and agree a price. Logistics management software runs the work after that: bookings, hub operations, delivery and reporting. Many Indian networks need both, because introductions fall apart when execution goes back to spreadsheets and WhatsApp.',
        ],
      },
      {
        heading: 'How Doorear fits',
        paragraphs: [
          'Doorear combines marketplace features, such as procurement RFQs, proposals and agreements, with an operator workspace for bookings, hubs, delivery runs and MIS. Shippers and logistics providers work on the same records after the deal is done.',
        ],
      },
    ],
  },

  'locations/bangalore': {
    title: 'Courier and logistics software for Bangalore networks',
    answer:
      'Bangalore courier and 3PL teams handle heavy eCommerce volume, fast network growth and dense PIN coverage across the city and its suburbs. Doorear gives these teams one system for AWB booking, hub scans, delivery runs, POD and branch-wise MIS, so growth does not mean more spreadsheets.',
    sections: [
      {
        heading: 'What Bangalore operators deal with',
        paragraphs: [
          "Bangalore is one of India's largest eCommerce and quick-delivery markets. Courier and 3PL networks here add branches and riders quickly, run tight delivery windows, and face peak spikes during sale seasons. Delivery hubs across areas such as Whitefield, Electronic City, Peenya and Yelahanka each need their own queues, while operations leaders need one view of the city.",
        ],
        bullets: [
          'Fast network scaling without losing booking quality.',
          'Dispatch bottlenecks at hubs during sale peaks.',
          'Daily control tower standups that need the same numbers for every branch.',
          'Procurement and commercial teams that need operational data to plan capacity.',
        ],
      },
      {
        heading: 'How Doorear helps Bangalore networks',
        paragraphs: [
          "Each hub or branch is set up in Doorear's branch hierarchy with its own users. Bookings are checked against serviceable PINs, hubs run inward, sorting and delivery runs on the same shipment record, and leaders see OFD, delays and throughput by branch. Shipment top-ups help absorb festive and sale-season peaks.",
        ],
      },
      {
        heading: 'Getting started',
        paragraphs: [
          'Most Bangalore teams start with one hub and its delivery branches, then add the rest of the city and nearby Karnataka branches once daily MIS matches their old reports. Book a demo to map your branches and PIN coverage.',
        ],
      },
    ],
  },
}

export function getDepthGuide(path: string): DepthGuide | undefined {
  return depthGuides[path]
}
