import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import styles from './Navbar.module.css'
import Logo from './Logo'
import Garland from './Garland'
import Fireworks from './Fireworks'
import SantaHat from './SantaHat'
import PartyHat from './PartyHat'
import { getSeason } from '../season'

const links = [
  { to: '/',        label: 'Start'   },
  { to: '/eget',    label: 'Eget'    },
  { to: '/om-oss',  label: 'Om Oss'  },
  { to: '/kontakt', label: 'Kontakt' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const season = getSeason()
  const [instant, setInstant] = useState(false)

  function closeForNavigation() {
    setInstant(true)
    setOpen(false)
  }

  function toggle() {
    setInstant(false)
    setOpen(o => !o)
  }

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <nav className={`${styles.navbar} ${open ? styles.navOpen : ''}`}>
      <NavLink to="/" className={styles.logo} onClick={closeForNavigation}>
        <span className={styles.logoWrap}>
          <Logo className={styles.logoText} />
          {season === 'christmas' && <SantaHat className={styles.hat} />}
          {season === 'newyear' && <PartyHat className={styles.partyHat} />}
        </span>
      </NavLink>

      <ul id="main-menu" className={`${styles.links} ${open ? styles.open : ''} ${instant ? styles.instant : ''}`}>
        {links.map(({ to, label }, i) => (
          <li key={to} style={{ '--i': i } as React.CSSProperties}>
            <NavLink
              to={to}
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.active}` : styles.link
              }
              onClick={closeForNavigation}
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>

      <button
        className={`${styles.hamburger} ${open ? styles.openBtn : ''}`}
        onClick={toggle}
        aria-label={open ? 'Stäng meny' : 'Öppna meny'}
        aria-expanded={open}
        aria-controls="main-menu"
      >
        <span /><span /><span />
      </button>

      {season === 'christmas' && <Garland />}
      {season === 'newyear' && <Fireworks />}
    </nav>
  )
}
