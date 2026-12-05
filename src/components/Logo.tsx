import styles from './Logo.module.css'

const WORD = 'PUBBEL'
const FILLS = [styles.beer, styles.stripes, styles.gingham, styles.neon, styles.dots, styles.chrome]

type LogoProps = {
  animated?: boolean
  className?: string
  as?: 'span' | 'h1'
}

export default function Logo({ animated = false, className = '', as: Tag = 'span' }: LogoProps) {
  return (
    <Tag className={`${styles.logo} ${animated ? styles.animated : ''} ${className}`} aria-label="Pubbel" role="img">
      {WORD.split('').map((ch, i) => (
        <span key={i} className={styles.rise} style={animated ? { animationDelay: `${0.15 + i * 0.12}s` } : undefined} aria-hidden="true">
          <span className={styles.bob} style={animated ? { animationDelay: `${0.9 + i * 0.12}s` } : undefined}>
            <span className={`${styles.fill} ${FILLS[i]}`}>{ch}</span>
          </span>
        </span>
      ))}
    </Tag>
  )
}
