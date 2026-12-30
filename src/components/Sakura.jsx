import { useMemo } from 'react'

const PETAL = 'M0 0C-24-14-22-40-8-46L0-38 8-46C22-40 24-14 0 0Z'

export function Blossom({ size = 60, className = '', style, delay = 0 }) {
  return (
    <svg viewBox="-50 -50 100 100" width={size} height={size} className={`blossom ${className}`} style={style} aria-hidden="true">
      {[0, 72, 144, 216, 288].map((r, i) => (
        <g key={r} transform={`rotate(${r})`}>
          <path d={PETAL} className="bloom" fill="#f2bcc7" style={{ animationDelay: `${delay + i * 0.12}s` }} />
        </g>
      ))}
      <circle r="9" fill="#fbe3e7" />
      {[0, 60, 120, 180, 240, 300].map((r) => <circle key={r} cy="-13" r="2" fill="#b76e79" transform={`rotate(${r})`} />)}
    </svg>
  )
}

export function Branch({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute h-44 w-44 ${className}`} aria-hidden="true">
      <svg viewBox="0 0 160 160" className="absolute inset-0"><path d="M0 8C50 20 80 45 108 96M44 28C66 22 92 26 116 40M28 18C30 48 26 76 16 100" stroke="#a9787a" strokeWidth="2" fill="none" strokeLinecap="round" /></svg>
      <Blossom size={58} className="absolute left-2 top-1" />
      <Blossom size={38} className="absolute left-24 top-6" delay={0.5} />
      <Blossom size={46} className="absolute left-20 top-20" delay={0.9} />
      <Blossom size={28} className="absolute left-0 top-22" delay={1.3} />
    </div>
  )
}

export function Petals({ count = 18 }) {
  const petals = useMemo(() => Array.from({ length: count }, (_, i) => ({
    left: (i * 97) % 100,
    size: 9 + ((i * 7) % 11),
    dur: 11 + ((i * 5) % 10),
    delay: -((i * 3.7) % 18),
    drift: ((i % 2 ? 1 : -1) * (30 + ((i * 13) % 70))),
  })), [count])
  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden="true">
      {petals.map((p, i) => (
        <span key={i} className="petal" style={{ left: `${p.left}%`, width: p.size, height: p.size * 1.25, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s`, '--drift': `${p.drift}px` }} />
      ))}
    </div>
  )
}
