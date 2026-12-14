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
  'solutions/courier-aggregation': {
    title: 'Courier aggregator software: a guide for Indian B2B networks',
    answer:
      'A courier aggregator is a platform that lets one business ship through several courier partners from a single system instead of logging into each partner separately. For B2B courier companies and 3PLs in India, courier aggregator software also has to run the operations behind those bookings: AWBs, hub scans, manifests, delivery runs and branch-wise MIS.',
    sections: [
      {
        heading: 'How a courier aggregator works',
        paragraphs: [
          'Every shipment is booked once in the aggregator. The platform records sender and receiver details, the destination PIN, weight and the courier partner that will carry it, and gives the shipment one AWB or docket number. From there, the same record moves through pickup, hub inward, sorting, bagging, line haul, out for delivery (OFD) and proof of delivery (POD).',
          'Because every partner\'s shipments sit in the same system, operations and finance teams see one list of consignments, one set of delays and one set of numbers, rather than stitching together exports from five partner portals.',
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
            ['Who uses it', 'Online sellers buying labels', 'Courier companies, franchises, 3PLs, enterprise shippers'],
            ['Main job', 'Compare rates and print a label', 'Run bookings, hubs, delivery runs and MIS across partners'],
            ['Branches and roles', 'Usually one account', 'Branch hierarchy with role-based access'],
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
            ['Franchise counter staff', 'Fast AWB booking with PIN checks, own-branch shipment list'],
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
            ['Serviceable PIN validation per partner', 'Stops bookings that no partner can deliver'],
            ['Common lifecycle stages', 'Booking, inward, bag, manifest, OFD and POD mean the same thing for every partner'],
            ['Branch and role access', 'Each hub or branch sees only its consignments'],
            ['Partner-wise MIS', 'Compare delays and volumes across partners on one dashboard'],
            ['Integrations', 'Check which partners connect directly; this varies by vendor and deployment'],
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
      'Last mile delivery software manages the final leg of a shipment, from the delivery hub to the customer\'s door. For Indian courier and 3PL networks it should cover delivery runs, out for delivery (OFD) status, proof of delivery (POD), failed attempts and returns, and show supervisors how each branch is performing that day.',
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
            ['Freight / truck marketplace', 'Shippers with truck owners and fleet operators', 'Full or part truckloads between cities'],
            ['Courier aggregator', 'Sellers with several courier companies', 'Parcel shipping for online sellers'],
            ['B2B logistics marketplace', 'Manufacturers, distributors and brands with couriers, transporters and 3PLs', 'Ongoing B2B supply chain work, RFQs and contracts'],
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
          'Bangalore is one of India\'s largest eCommerce and quick-delivery markets. Courier and 3PL networks here add branches and riders quickly, run tight delivery windows, and face peak spikes during sale seasons. Delivery hubs across areas such as Whitefield, Electronic City, Peenya and Yelahanka each need their own queues, while operations leaders need one view of the city.',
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
          'Each hub or branch is set up in Doorear\'s branch hierarchy with its own users. Bookings are checked against serviceable PINs, hubs run inward, sorting and delivery runs on the same shipment record, and leaders see OFD, delays and throughput by branch. Shipment top-ups help absorb festive and sale-season peaks.',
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
