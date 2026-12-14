import type { StoryChapter } from './hero-story'

/**
 * Pencil-style line drawings behind each chapter of the hero scroll story.
 * Pure SVG strokes; decorative.
 */

type Kind = StoryChapter['key']

function Warehouse({ x, w, h }: { x: number; w: number; h: number }) {
  const y = 420 - h
  return (
    <g>
      <path d={`M${x} 420 V${y + 30} L${x + w / 2} ${y} L${x + w} ${y + 30} V420`} />
      {Array.from({ length: Math.floor(w / 60) }, (_, i) => {
        const dx = x + 20 + i * 60
        return (
          <g key={i}>
            <rect x={dx} y={420 - 70} width={44} height={70} />
            {[0, 1, 2, 3, 4].map((k) => (
              <path key={k} d={`M${dx} ${420 - 60 + k * 12} h44`} opacity={0.5} />
            ))}
          </g>
        )
      })}
      <path d={`M${x + 10} ${y + 46} H${x + w - 10}`} opacity={0.6} />
    </g>
  )
}

function Tree({ x, s = 1 }: { x: number; s?: number }) {
  return (
    <g transform={`translate(${x} 420) scale(${s})`}>
      <path d='M0 0 V-38' />
      <path d='M-22 -40 C -34 -60, -18 -86, 0 -84 C 18 -92, 34 -66, 22 -42 C 14 -32, -14 -32, -22 -40 Z' />
      <path d='M-8 -52 l8 6 l9 -9' opacity={0.5} />
    </g>
  )
}

function House({ x }: { x: number }) {
  return (
    <g>
      <path d={`M${x} 420 V350 L${x + 60} 310 L${x + 120} 350 V420`} />
      <rect x={x + 18} y={366} width={26} height={22} />
      <rect x={x + 70} y={372} width={26} height={48} />
      <path d={`M${x - 8} 354 L${x + 60} 306 L${x + 128} 354`} opacity={0.6} />
    </g>
  )
}

function Truck({ x, dark }: { x: number; dark?: boolean }) {
  return (
    <g>
      <rect x={x} y={366} width={120} height={44} rx={3} />
      <path d={`M${x + 120} 410 V378 h24 l16 18 V410 Z`} />
      <circle cx={x + 26} cy={414} r={8} />
      <circle cx={x + 96} cy={414} r={8} />
      <circle cx={x + 144} cy={414} r={8} />
      {dark ? <path d={`M${x + 160} 396 l120 -10 v24 Z`} stroke='none' fill='rgba(251,191,36,0.14)' /> : null}
    </g>
  )
}

export default function HeroSketch({ kind, dark }: { kind: Kind; dark?: boolean }) {
  const stroke = dark ? 'rgba(148,163,184,0.45)' : 'rgba(100,116,139,0.38)'
  return (
    <svg
      viewBox='0 0 1600 440'
      preserveAspectRatio='xMidYMax slice'
      className='absolute inset-x-0 bottom-0 h-[52%] w-full'
      fill='none'
      stroke={stroke}
      strokeWidth={1.4}
      strokeLinecap='round'
      strokeLinejoin='round'>
      <path d='M0 420 H1600' />
      {kind === 'origin' ? (
        <g>
          <Warehouse x={60} w={360} h={170} />
          <Warehouse x={1120} w={420} h={190} />
          <Tree x={470} />
          <Tree x={1070} s={1.2} />
          <path d='M440 400 H1100 M440 392 H1100' opacity={0.5} />
          {Array.from({ length: 22 }, (_, i) => (
            <circle key={i} cx={450 + i * 30} cy={404} r={5} opacity={0.5} />
          ))}
        </g>
      ) : null}
      {kind === 'linehaul' ? (
        <g>
          <circle cx={1320} cy={110} r={46} />
          <path d='M1300 80 a46 46 0 0 0 30 74' opacity={0.6} />
          {Array.from({ length: 40 }, (_, i) => (
            <circle key={i} cx={(i * 397) % 1600} cy={30 + ((i * 131) % 220)} r={1.4} fill={stroke} stroke='none' />
          ))}
          <path d='M0 330 C 200 290, 380 300, 560 320 S 900 280, 1100 300 S 1450 330, 1600 300' />
          <path d='M0 380 H1600' />
          {Array.from({ length: 20 }, (_, i) => (
            <path key={i} d={`M${i * 84 + 10} 400 h40`} opacity={0.7} />
          ))}
          <Truck x={180} dark />
          <Truck x={1180} dark />
          {[340, 760, 1500].map((x) => (
            <path key={x} d={`M${x} 420 V330 M${x} 330 h26`} />
          ))}
        </g>
      ) : null}
      {kind === 'dest' ? (
        <g>
          <Warehouse x={80} w={300} h={150} />
          <Warehouse x={1180} w={360} h={160} />
          {[0, 1, 2].map((r) => (
            <g key={r} transform={`translate(${470 + r * 220} 300)`}>
              <rect width={180} height={120} />
              <path d='M0 40 H180 M0 80 H180' />
              {[0, 1, 2].map((k) => (
                <rect key={k} x={14 + k * 56} y={12} width={36} height={24} opacity={0.6} />
              ))}
            </g>
          ))}
          <g transform='translate(1080 372)'>
            <circle cx={0} cy={40} r={10} />
            <circle cx={54} cy={40} r={10} />
            <path d='M0 40 L20 10 H42 L54 40 M20 10 l-6 -14 h-10' />
          </g>
        </g>
      ) : null}
      {kind === 'delivered' ? (
        <g>
          <House x={80} />
          <House x={300} />
          <Tree x={250} s={0.9} />
          <House x={1160} />
          <House x={1380} />
          <Tree x={1330} s={1.1} />
          <Tree x={560} s={1.2} />
          <Tree x={1060} s={0.8} />
          <path d='M600 420 C 700 400, 900 400, 1000 420' opacity={0.6} />
        </g>
      ) : null}
      {kind === 'booked' ? <Warehouse x={60} w={300} h={140} /> : null}
    </svg>
  )
}
