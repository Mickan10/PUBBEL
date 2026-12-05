import { useState, FormEvent } from 'react'
import { Link } from 'react-router-dom'
import page from '../styles/page.module.css'
import styles from './Kontakt.module.css'

export default function Kontakt() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <main className={page.wrapper}>
      <div className={page.inner}>
        <header className={page.header}>
          <h1 className={page.title}>KONTAKT</h1>
          <p className={page.lead}>Har du frågor, idéer eller vill samarbeta? Vi hör gärna från dig!</p>
        </header>

        <div className={styles.layout}>
          <ul className={styles.contactList}>
            <li>
              <span className={page.sectionTitle}>E-post</span>
              hej@pubbel.se
            </li>
          </ul>

          {sent ? (
            <div className={styles.thankYou}>
              <h2>TACK!</h2>
              <p>Vi återkommer så snart vi kan.</p>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit}>
              <label>
                Namn
                <input type="text" placeholder="Ditt namn" required />
              </label>
              <label>
                E-post
                <input type="email" placeholder="din@email.se" required />
              </label>
              <label>
                Meddelande
                <textarea rows={5} placeholder="Skriv ditt meddelande..." required />
              </label>
              <button type="submit" className={page.btn}>
                Skicka meddelande
              </button>
              <p className={styles.privacyNote}>
                Genom att skicka godkänner du att vi sparar dina uppgifter för
                att kunna svara dig. Läs vår{' '}
                <Link to="/integritetspolicy">integritetspolicy</Link>.
              </p>
            </form>
          )}
        </div>
      </div>
    </main>
  )
}
