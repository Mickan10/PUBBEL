import { isChristmasSeason } from '../season'
import styles from './Garland.module.css'

export default function Garland() {
  if (!isChristmasSeason()) return null

  return (
    <svg className={styles.garland} width="100%" height="34" aria-hidden="true">
      <defs>
        <pattern id="garland-swag" width="180" height="34" patternUnits="userSpaceOnUse">
          <path d="M0,3 Q45,24 90,3 Q135,24 180,3" fill="none" stroke="#14532d" strokeWidth="8" strokeLinecap="round" />
          <path d="M0,3 Q45,24 90,3 Q135,24 180,3" fill="none" stroke="#1f7a43" strokeWidth="5" strokeDasharray="1.5 3" strokeLinecap="round" />
          <path d="M0,1 Q45,22 90,1 Q135,22 180,1" fill="none" stroke="#2f9e5b" strokeWidth="1.5" strokeDasharray="1 4" strokeLinecap="round" />
          <line x1="45" y1="13" x2="45" y2="18" stroke="#c9a227" strokeWidth="1" />
          <circle className={styles.bauble} cx="45" cy="21.5" r="4" fill="#d11f37" />
          <circle cx="43.6" cy="20.2" r="1.1" fill="#fff" opacity="0.7" />
          <line x1="135" y1="13" x2="135" y2="18" stroke="#c9a227" strokeWidth="1" />
          <circle className={styles.bauble} cx="135" cy="21.5" r="4" fill="#e8b923" />
          <circle cx="133.6" cy="20.2" r="1.1" fill="#fff" opacity="0.7" />
          <g className={styles.snow} fill="#fff">
            <circle cx="20" cy="27" r="1.2" />
            <circle cx="72" cy="31" r="0.9" />
            <circle cx="112" cy="28" r="1.3" />
            <circle cx="160" cy="31" r="1" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="34" fill="url(#garland-swag)" />
    </svg>
  )
}
