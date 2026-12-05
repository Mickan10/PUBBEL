import FireworkBurst from './FireworkBurst'
import styles from './Fireworks.module.css'

const BURSTS = [
  { left: 4, top: 8, size: 26, color: '#FFD60A', delay: 0 },
  { left: 15, top: 2, size: 18, color: '#FF2D95', delay: 1.1 },
  { left: 27, top: 10, size: 22, color: '#00CCDD', delay: 0.5 },
  { left: 39, top: 4, size: 16, color: '#ffffff', delay: 1.7 },
  { left: 51, top: 9, size: 24, color: '#FFD60A', delay: 0.8 },
  { left: 63, top: 2, size: 18, color: '#FF2D95', delay: 2.1 },
  { left: 75, top: 10, size: 22, color: '#00CCDD', delay: 0.3 },
  { left: 87, top: 4, size: 18, color: '#ffffff', delay: 1.4 },
  { left: 96, top: 9, size: 20, color: '#FFD60A', delay: 2.4 },
]

export default function Fireworks() {
  return (
    <div className={styles.strip} aria-hidden="true">
      {BURSTS.map((b, i) => (
        <FireworkBurst
          key={i}
          color={b.color}
          className={styles.burst}
          style={{ left: `${b.left}%`, top: b.top, width: b.size, height: b.size, animationDelay: `${b.delay}s` }}
        />
      ))}
    </div>
  )
}
