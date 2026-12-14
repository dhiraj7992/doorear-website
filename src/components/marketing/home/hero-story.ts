/**
 * Chapters of the homepage scroll story. Chapter 0 is the hero itself
 * (H1 + CTAs); chapters 1-4 replace the copy as the visitor scrolls.
 * The parcel in the 3D scene changes state per chapter.
 */

export type StoryChapter = {
  key: 'booked' | 'origin' | 'linehaul' | 'dest' | 'delivered'
  step: string
  label: string
  title: string
  body: string
  tag: string
  action: string
  /** stage background */
  bg: string
  dark?: boolean
  ai?: boolean
}

export const STORY: readonly StoryChapter[] = [
  {
    key: 'booked',
    step: '01',
    label: 'Booked',
    title: 'Booked and PIN-checked',
    body: '',
    tag: 'Booking & PIN check',
    action: 'PIN 110001 is serviceable. AWB 29499 created.',
    bg: '#f8fafc',
  },
  {
    key: 'origin',
    step: '02',
    label: 'Origin hub',
    title: 'Scanned, bagged and manifested',
    body: 'Every parcel is scanned into a bag and onto a manifest at the origin hub, so branch teams see exactly what leaves, on which vehicle, and when.',
    tag: 'Bags & manifests',
    action: 'Bagged in B-12 and added to manifest M-208.',
    bg: '#eaf1fe',
  },
  {
    key: 'linehaul',
    step: '03',
    label: 'Linehaul',
    title: 'Assistive AI watches the SLA overnight',
    body: 'On the DEL → BOM lane, Doorear flags shipments at risk of missing their SLA and moves their inward scan up the queue, before the delay reaches the customer.',
    tag: 'AI risk signal',
    action: 'SLA risk on DEL → BOM flagged. Inward scan prioritised.',
    bg: '#0f172a',
    dark: true,
    ai: true,
  },
  {
    key: 'dest',
    step: '04',
    label: 'Destination hub',
    title: 'Inward scan, sorted, rider assigned',
    body: 'The destination branch scans the bag in, sorts parcels by route and assigns a rider for out-for-delivery, all in the same system.',
    tag: 'Hub ops & OFD',
    action: 'Inward scanned. Rider assigned for out-for-delivery.',
    bg: '#e7eefc',
  },
  {
    key: 'delivered',
    step: '05',
    label: 'Delivered',
    title: 'Proof of delivery, billed and reported',
    body: 'POD is captured at the door. The GST invoice, COD and MIS update on their own, so finance and operations read the same numbers.',
    tag: 'POD, billing & MIS',
    action: 'POD captured. GST invoice and MIS updated.',
    bg: '#fbf7ef',
  },
] as const

export const STORY_LAST = STORY.length - 1

/**
 * Turn raw scroll progress (0..LAST) into a staged value that rests on each
 * chapter for a while and eases between them.
 */
export function stageOf(v: number) {
  const c = Math.max(0, Math.min(STORY_LAST, v))
  const i = Math.floor(c)
  const f = c - i
  const k = Math.max(0, Math.min(1, (f - 0.3) / 0.45))
  return i + k * k * (3 - 2 * k)
}
