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
              Allt började i Schlätta, ett litet ställe utanför Skövde som du förmodligen
              aldrig hört talas om. Det gör inget, det har nästan ingen. Där växte
              <strong> Mickan</strong> upp.
            </p>
            <p>
              De flesta som jobbar med programmering verkar ha börjat ungefär samtidigt som
              de lärde sig knyta skorna. För Mickan kom drömmen lite senare, i den åldern då
              man säger "oj" när man reser sig från soffan. Men drömmen var stark, så det
              blev att packa laptopen och dra ut i "världen" med höga ambitioner.
            </p>
            <p>
              IT-branschen stod inte direkt och väntade. Det blev ansökan efter ansökan och
              intervju efter intervju, och svaret var nästan alltid detsamma: "Vi återkommer."
              Det gjorde de aldrig.
            </p>
            <p>
              Till slut kändes det dumt att bara sitta och vänta. Om ingen ville betala Mickan
              för att programmera fick det bli programmering ändå, fast på egen hand. Och då
              kunde det lika gärna bli något som faktiskt behövdes. Så blev det Pubbel.
            </p>
          </div>
        </section>

        <aside className={styles.ps}>
          <span className={styles.psLabel}>P.S.</span>
          <p>
            Mickan har fått jobb nu. Någon återkom till slut! Men Pubbel får vara kvar,
            det är alldeles för roligt för att sluta.
          </p>
        </aside>
      </div>
    </main>
  )
}
