import { Link } from 'react-router-dom'
import styles from './AbortLink.module.css'

export default function AbortLink({ to, className = '' }: { to: string; className?: string }) {
  return (
    <div className={`${styles.row} ${className}`}>
      <Link to={to} className={styles.link}>← Avbryt</Link>
    </div>
  )
}
