/**
 * Shared data + timeline for the 3D hero journey. One shipment moves
 * booking → origin hub → linehaul → destination hub → delivered, and at each
 * stop Doorear shows what it did. Kept free of three.js imports so the card
 * shell can use it without pulling the 3D bundle.
 */

export type JourneyStop = {
  key: 'booked' | 'origin' | 'linehaul' | 'dest' | 'delivered'
  label: string
  who: string
  action: string
  tag: string
  ai?: boolean
}

export const JOURNEY_STOPS: readonly JourneyStop[] = [
  {
    key: 'booked',
    label: 'Booked',
    who: 'Manufacturer / eCom',
    action: 'PIN 110001 is serviceable. AWB 29499 created.',
    tag: 'Booking & PIN check',
  },
  {
    key: 'origin',
    label: 'Origin hub',
    who: 'Courier / 3PL',
    action: 'Bagged in B-12 and added to manifest M-208.',
    tag: 'Bags & manifests',
  },
  {
    key: 'linehaul',
    label: 'Linehaul',
    who: 'Transporter',
    action: 'SLA risk on DEL → BOM flagged. Inward scan prioritised.',
    tag: 'AI risk signal',
    ai: true,
  },
  {
    key: 'dest',
    label: 'Dest. hub',
    who: 'Branch team',
    action: 'Inward scanned. Rider assigned for out-for-delivery.',
    tag: 'Hub ops & OFD',
  },
  {
    key: 'delivered',
    label: 'Delivered',
    who: 'Customer',
    action: 'POD captured. GST invoice and MIS updated.',
    tag: 'POD, billing & MIS',
  },
] as const

export const DWELL = 1.7
export const TRAVEL = 2.0
export const END_PAUSE = 1.4
const SEG = DWELL + TRAVEL
export const LOOP = JOURNEY_STOPS.length * DWELL + (JOURNEY_STOPS.length - 1) * TRAVEL + END_PAUSE
const LAST = JOURNEY_STOPS.length - 1

const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2)

/** Time (s) inside the loop where the shipment arrives at stop i. */
export const arriveAt = (i: number) => i * SEG

/**
 * Where the shipment is at time t (seconds into the loop).
 * u is the curve parameter: stop i sits at u = i / LAST.
 */
export function journeyAt(t: number): { u: number; step: number; moving: boolean } {
  const tt = ((t % LOOP) + LOOP) % LOOP
  for (let i = 0; i <= LAST; i++) {
    const s = i * SEG
    if (tt < s + DWELL || i === LAST) return { u: i / LAST, step: i, moving: false }
    if (tt < s + SEG) {
      const k = easeInOut((tt - s - DWELL) / TRAVEL)
      return { u: (i + k) / LAST, step: i, moving: true }
    }
  }
  return { u: 1, step: LAST, moving: false }
}
