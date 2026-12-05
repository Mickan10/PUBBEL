import type { CSSProperties } from 'react'

export default function SantaSleigh({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 280 80" aria-hidden="true">
      <defs>
        <g id="reindeer">
          <ellipse cx="0" cy="0" rx="16" ry="7" />
          <path d="M9,-3 L17,-14 L22,-12 L14,1 Z" />
          <ellipse cx="22" cy="-14" rx="6.5" ry="3.5" />
          <path d="M-15,-2 L-21,-6 L-17,1 Z" />
          <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M19,-17 L15,-26 M15,-26 L11,-29 M15,-26 L18,-31 M22,-17 L23,-27 M23,-27 L27,-30 M23,-27 L21,-31" />
            <path d="M10,4 L18,11 M6,5 L11,14 M-10,4 L-18,10 M-13,3 L-23,6" />
          </g>
        </g>
      </defs>
      <g fill="currentColor">
        <path d="M70,30 Q150,14 173,25 M70,30 Q190,6 243,21" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
        <circle cx="46" cy="36" r="9" />
        <circle cx="64" cy="35" r="9" />
        <circle cx="66" cy="22" r="5" />
        <path d="M61,20 L67,8 L73,17 Z" />
        <circle cx="74" cy="18" r="2.2" />
        <path d="M34,58 L90,58 Q99,46 93,34 L77,41 L42,41 Q32,42 34,58 Z" />
        <path d="M28,64 L92,64 Q104,64 104,54" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M44,58 L42,64 M80,58 L82,64" stroke="currentColor" strokeWidth="2" />
        <use href="#reindeer" transform="translate(158 40)" />
        <use href="#reindeer" transform="translate(226 34)" />
      </g>
    </svg>
  )
}
