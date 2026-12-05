import page from '../styles/page.module.css'
import styles from './OmOss.module.css'

export default function OmOss() {
  return (
    <main className={page.wrapper}>
      <div className={page.inner}>
        <header className={page.header}>
          <h1 className={page.title}>
            OM <s className={styles.struck}>OSS</s> MIG
          </h1>
          <p className={page.lead}>
            En app gjord av kärlek, desperation och alldeles för mycket ledig tid.
          </p>
        </header>

        <section className={page.section}>
          <h2 className={page.sectionTitle}>Historien om Pubbel</h2>
          <div className={page.text}>
            <p>
              Det hela börjar i Schlätta — ett litet samhälle strax utanför Skövde som
              du förmodligen aldrig hört talas om, och det är helt okej. Där växte
              <strong> Mickan</strong> upp, drömde stora drömmar om att bli en
              programmerare och drog sedan iväg ut i världen med laptop och höga ambitioner.
            </p>
            <p>
              Spoiler: IT-branschen ville inte riktigt ha Mickan. Ansökan efter ansökan.
              Intervju efter intervju. CV skickat in i ett digitalt svart hål som kallas
              "Vi återkommer". De återkom aldrig.
            </p>
            <p>
              Men vad gör man när man kan programmera men inget företag tycks notera det?
              Man bygger något eget, förstås. Och helst något man faktiskt <em>behöver</em>.
            </p>
          </div>
        </section>

        <aside className={styles.ps}>
          <span className={styles.psLabel}>P.S.</span>
          <p>
            Mickan fick jobb. Någon återkom till slut. Pubbel blir kvar ändå —
            för när man väl har byggt ett eget quiz är det svårt att sluta.
          </p>
        </aside>
      </div>
    </main>
  )
}
