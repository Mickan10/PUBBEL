export default function SantaHat({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 52" aria-hidden="true">
      <path d="M8,40 C10,22 22,8 40,6 C50,5 56,12 58,22 C52,16 46,15 42,18 C38,24 40,32 44,40 Z" fill="#d11f37" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M40,6 C47,6 51,10 52,15" fill="none" stroke="#a3172b" strokeWidth="2" strokeLinecap="round" />
      <rect x="3" y="37" width="46" height="12" rx="6" fill="#fff" stroke="#111" strokeWidth="2.5" />
      <circle cx="58" cy="24" r="6" fill="#fff" stroke="#111" strokeWidth="2.5" />
    </svg>
  )
}
