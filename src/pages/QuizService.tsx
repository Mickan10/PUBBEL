import { Link } from 'react-router-dom'
import page from '../styles/page.module.css'
import styles from './QuizService.module.css'

const occasions = [
  { label: '18-årskalas',   desc: 'Starta vuxenlivet med världens bästa quiz.' },
  { label: '20-årskalas',   desc: 'Fortfarande ung nog att inte veta allt.' },
  { label: '40-årskalas',   desc: 'Nu vet man åtminstone hälften av svaren.' },
  { label: 'Bröllop',       desc: 'Testa om ni verkligen känner varandra.' },
  { label: 'Girls Night',   desc: 'Prosecco + quiz = perfekt kväll.' },
  { label: 'Företagsevent', desc: 'Teambuilding som faktiskt är rolig.' },
]

const products = [
  {
    name: 'Skräddarsytt quiz',
    price: '100 kr',
    text: 'Ett klassiskt quiz med frågor anpassade för er — personliga hälsningar, interna skämt och frågor som faktiskt passar gruppen. Perfekt som underhållning vid middagen eller som kvällens höjdpunkt.',
    features: [
      'Valfritt antal frågor och ronder',
      'Välj kategorier själv',
      'Vi kan lägga in personliga frågor om festen/paret',
      'Du bestämmer bakgrund, ljudeffekter och stil',
      'Levereras digitalt, klart att köra',
    ],
  },
  {
    name: 'Svaret är!',
    price: '300 kr',
    text: 'Du känner säkert till det klassiska TV-formatet där svaret ges och lagen måste lista ut frågan. Vi kör samma upplägg — fast med era egna kategorier och en quizmaster som håller koll på kaoset.',
    features: [
      '5 kategorier med 5 frågor vardera',
      'Poängsättning och dramatisk final',
      'Fungerar för 2–8 lag',
      'Du bestämmer bakgrund, ljudeffekter och stil',
      'Vi kan leda kvällen eller leverera allt material',
    ],
  },
]

export default function QuizService() {
  return (
    <main className={page.wrapper}>
      <div className={page.inner}>
        <header className={page.header}>
          <span className={page.eyebrow}>Skräddarsytt</span>
          <h1 className={page.title}>BOKA DITT<br />EGET QUIZ</h1>
          <p className={page.lead}>
            Vi sätter ihop ett quiz anpassat precis för er kväll —
            rätt svårighetsgrad, rätt tema, rätt stämning.
            Du beställer, vi fixar. Sen är det bara att hälla upp.
          </p>
          <Link to="/kontakt" className={`${page.btn} ${styles.heroBtn}`}>Kontakta oss</Link>
        </header>

        <section className={page.section}>
          <h2 className={page.sectionTitle}>Passar till</h2>
          <div className={page.grid}>
            {occasions.map(({ label, desc }) => (
              <div key={label} className={page.card}>
                <h3>{label}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={page.section}>
          <h2 className={page.sectionTitle}>Vad kan man beställa?</h2>
          <div className={`${page.grid} ${styles.products}`}>
            {products.map(p => (
              <div key={p.name} className={page.card}>
                <div className={styles.productHead}>
                  <h3>{p.name}</h3>
                  <span className={styles.price}>{p.price}</span>
                </div>
                <p>{p.text}</p>
                <ul className={styles.features}>
                  {p.features.map(f => <li key={f}>{f}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.cta}>
          <h2>LÅTER DET BRA?</h2>
          <p>Hör av dig via kontaktsidan så pratar vi datum, upplägg och pris.</p>
          <Link to="/kontakt" className={page.btn}>Skicka en förfrågan</Link>
        </section>
      </div>
    </main>
  )
}
