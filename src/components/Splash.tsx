import { useEffect, useState } from 'react'
import Logo from './Logo'
import { SPLASH_KEY, splashAlreadySeen } from '../splash'
import styles from './Splash.module.css'

const SHOW_MS = 3000
const EXIT_MS = 900
const COLORS = ['#FFD60A', '#FF006E', '#00CCDD', '#FF6B35', '#00C49A']
const PAGE_COLOR = '#0a0a0a'

function setBrowserColor(color: string) {
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color)
  document.documentElement.style.backgroundColor = color
  document.body.style.backgroundColor = color
}

export default function Splash() {
  const [visible, setVisible] = useState(() => !splashAlreadySeen())
  const [leaving, setLeaving] = useState(false)
  const [colorIdx, setColorIdx] = useState(0)

  useEffect(() => {
    if (!visible) return
    document.body.style.overflow = 'hidden'
    const cycle = window.setInterval(() => setColorIdx(i => (i + 1) % COLORS.length), SHOW_MS / COLORS.length)
    const leave = window.setTimeout(() => setLeaving(true), SHOW_MS)
    return () => {
      window.clearInterval(cycle)
      window.clearTimeout(leave)
      document.body.style.overflow = ''
    }
  }, [visible])

  useEffect(() => {
    setBrowserColor(visible && !leaving ? COLORS[colorIdx] : PAGE_COLOR)
  }, [visible, leaving, colorIdx])

  useEffect(() => {
    if (!leaving) return
    try { sessionStorage.setItem(SPLASH_KEY, '1') } catch { void 0 }
    const done = window.setTimeout(() => setVisible(false), EXIT_MS)
    return () => window.clearTimeout(done)
  }, [leaving])

  useEffect(() => {
    if (!visible || leaving) return
    const skip = (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') setLeaving(true) }
    window.addEventListener('keydown', skip)
    return () => window.removeEventListener('keydown', skip)
  }, [visible, leaving])

  if (!visible) return null

  return (
    <div
      className={`${styles.splash} ${leaving ? styles.leaving : ''}`}
      style={{ background: COLORS[colorIdx] }}
      onClick={() => setLeaving(true)}
      role="presentation"
    >
      <Logo as="h1" animated className={styles.word} />
    </div>
  )
}
