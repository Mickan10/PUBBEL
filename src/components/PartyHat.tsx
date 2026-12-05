export default function PartyHat({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 60" aria-hidden="true">
      <defs>
        <clipPath id="party-hat-cone">
          <path d="M24,8 L42,52 L6,52 Z" />
        </clipPath>
      </defs>
      <path d="M24,8 L42,52 L6,52 Z" fill="#FFD60A" />
      <g clipPath="url(#party-hat-cone)" fill="#FF2D95">
        <path d="M0,22 L48,14 L48,20 L0,28 Z" />
        <path d="M0,36 L48,28 L48,34 L0,42 Z" />
        <path d="M0,50 L48,42 L48,48 L0,56 Z" />
      </g>
      <path d="M24,8 L42,52 L6,52 Z" fill="none" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="24" cy="7" r="5" fill="#00CCDD" stroke="#111" strokeWidth="2.5" />
    </svg>
  )
}
