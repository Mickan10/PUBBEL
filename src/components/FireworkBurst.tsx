import type { CSSProperties } from 'react'

const RAYS = Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6)

export default function FireworkBurst({ color, className, style }: { color: string; className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="-12 -12 24 24" aria-hidden="true">
      <g stroke={color} strokeWidth="1.4" strokeLinecap="round">
        {RAYS.map((a, i) => (
          <line key={i} x1={Math.cos(a) * 4} y1={Math.sin(a) * 4} x2={Math.cos(a) * 10} y2={Math.sin(a) * 10} />
        ))}
      </g>
      <circle r="1.6" fill={color} />
    </svg>
  )
}
