import { useState } from 'react'
import { SongPack, categoryMeta } from '../data/questions'
import { blurActiveElement, themeStyle } from '../utils'
import { Team, DEFAULT_TEAMS, TeamSetup, ScoreBar, TeamPicker, HelpPopup, FinishedScreen } from '../components/TeamGame'
import AbortLink from '../components/AbortLink'
import styles from './SangfallanGame.module.css'

type Phase = 'setup' | 'round' | 'finished'

const BASE_POINTS = 500
const STEP = 100
const MIN_POINTS = 100
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

function funnyLines(winner: string, loser: string) {
  return [
    `${loser} sjunger nästa låt helt själv, utan mic.`,
    `${loser} får blunda och gissa nästa artist.`,
    `${winner} väljer nästa spellista för kvällen.`,
    `${loser} håller takten. Eller försöker.`,
    `${loser} bjuder laget på en runda. Det är bara rimligt.`,
    `${loser} dansar en runda — helt utan musik.`,
    `${loser} får sjunga refrängen en gång till. Live.`,
    `Grattis ${winner}! Kvällens riktiga popstjärnor.`,
  ]
}

export default function SangfallanGame({ pack, category }: { pack: SongPack; category: string }) {
  const meta = categoryMeta[category]
  const backTo = `/quiz/${category}`

  const [phase,    setPhase]    = useState<Phase>('setup')
  const [teams,    setTeams]    = useState<Team[]>([])
  const [songIdx,  setSongIdx]  = useState(0)
  const [opened,   setOpened]   = useState<number[]>([])
  const [gaveUp,   setGaveUp]   = useState(false)
  const [showHelp, setShowHelp] = useState(false)

  const song  = pack.songs[songIdx]
  const words = song.line.split(' ')
  const pointValue = Math.max(MIN_POINTS, BASE_POINTS - opened.length * STEP)

  function startGame(names: string[]) {
    setTeams(names.map(name => ({ name, score: 0 })))
    setSongIdx(0)
    setOpened([])
    setGaveUp(false)
    setPhase('round')
    setShowHelp(true)
  }

  function openBox(i: number) {
    if (opened.includes(i)) return
    setOpened(prev => [...prev, i])
  }

  function nextSong() {
    blurActiveElement()
    const next = songIdx + 1
    if (next >= pack.songs.length) {
      setPhase('finished')
    } else {
      setSongIdx(next)
      setOpened([])
      setGaveUp(false)
    }
  }

  function awardPoints(teamIdx: number) {
    setTeams(prev => prev.map((t, i) => i === teamIdx ? { ...t, score: t.score + pointValue } : t))
    nextSong()
  }

  if (phase === 'setup') return (
    <main className={styles.wrapper} style={themeStyle(meta)}>
      <TeamSetup
        badge={`${meta.label} — Sångfällan`}
        title={pack.title}
        desc={pack.desc}
        initialNames={teams.length ? teams.map(t => t.name) : DEFAULT_TEAMS}
        backTo={backTo}
        onStart={startGame}
      />
    </main>
  )

  if (phase === 'finished') return (
    <main className={styles.wrapper} style={themeStyle(meta)}>
      <FinishedScreen teams={teams} funnyLines={funnyLines} backTo={backTo} onRestart={() => setPhase('setup')} />
    </main>
  )

  return (
    <main className={styles.wrapper} style={themeStyle(meta)}>
      <div className={styles.stage}>
        <AbortLink to={backTo} />
        <ScoreBar teams={teams}>{songIdx + 1} / {pack.songs.length}</ScoreBar>

        <div className={styles.roundCard}>
          <p className={styles.pointValue}>{pointValue} p</p>

          <div className={styles.boxRow}>
            {words.map((word, i) => {
              const isOpen = opened.includes(i) || gaveUp
              return (
                <button
                  key={i}
                  className={`${styles.box} ${isOpen ? styles.boxOpen : ''}`}
                  onClick={() => openBox(i)}
                  disabled={isOpen}
                  aria-label={isOpen ? word : `Öppna ruta ${LETTERS[i % LETTERS.length]}`}
                >
                  <span className={styles.boxLetter}>
                    {isOpen ? word : LETTERS[i % LETTERS.length]}
                  </span>
                </button>
              )
            })}
          </div>

          {!gaveUp && opened.length > 0 && (
            <p className={styles.hintText}>{song.hints[opened[opened.length - 1]]}</p>
          )}

          {gaveUp ? (
            <p className={styles.songReveal}>{song.song} — {song.artist}</p>
          ) : (
            <button className={styles.revealBtn} onClick={() => setGaveUp(true)}>
              Visa rätt låt
            </button>
          )}

          <TeamPicker key={songIdx} label="VILKET LAG GISSADE RÄTT?" teams={teams} onAward={awardPoints} onNobody={nextSong} />
        </div>
      </div>

      {showHelp && (
        <HelpPopup onClose={() => setShowHelp(false)}>
          <li>En rad ur en låt döljs bakom rutor, ett ord i taget — sjung eller säg vilken låt det är!</li>
          <li>Klicka på en ruta för att avslöja ordet plus en klurig ledtråd om låten — men färre öppnade rutor ger fler poäng.</li>
          <li>Ett lag kan gissa när som helst — klicka "Visa rätt låt" för att kolla om de hade rätt innan ni delar ut poängen.</li>
          <li>Gissa vilken låt det är — välj vilket lag som gissade rätt, eller "Ingen fick det".</li>
          <li>Är det ett lags tur får inget annat lag svara, även om de vet svaret — vänta på er tur!</li>
        </HelpPopup>
      )}
    </main>
  )
}
