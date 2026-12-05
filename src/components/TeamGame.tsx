import { useState, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { pickRandom } from '../utils'
import styles from './TeamGame.module.css'

export type Team = { name: string; score: number }

const MAX_TEAMS = 6
const MIN_TEAMS = 2
export const DEFAULT_TEAMS = ['Lag 1', 'Lag 2']

type TeamSetupProps = {
  badge: string
  title: string
  desc: string
  initialNames: string[]
  backTo: string
  onStart: (names: string[]) => void
}

export function TeamSetup({ badge, title, desc, initialNames, backTo, onStart }: TeamSetupProps) {
  const [names, setNames] = useState(initialNames)
  const validNames = names.map(n => n.trim()).filter(Boolean)
  const canStart = validNames.length >= MIN_TEAMS

  function addTeam() {
    if (names.length < MAX_TEAMS) setNames(prev => [...prev, `Lag ${prev.length + 1}`])
  }
  function removeTeam(i: number) {
    if (names.length > MIN_TEAMS) setNames(prev => prev.filter((_, idx) => idx !== i))
  }
  function updateName(i: number, val: string) {
    setNames(prev => prev.map((n, idx) => idx === i ? val : n))
  }

  return (
    <div className={styles.card}>
      <span className={styles.badge}>{badge}</span>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.desc}>{desc}</p>

      <div className={styles.teamSection}>
        <p className={styles.teamLabel}>LAG ({names.length}/{MAX_TEAMS})</p>
        {names.map((name, i) => (
          <div key={i} className={styles.teamRow}>
            <input
              className={styles.teamInput}
              value={name}
              onChange={e => updateName(i, e.target.value)}
              placeholder={`Lag ${i + 1}`}
              aria-label={`Namn på lag ${i + 1}`}
              maxLength={20}
            />
            {names.length > MIN_TEAMS && (
              <button className={styles.removeBtn} onClick={() => removeTeam(i)} aria-label={`Ta bort ${name || `lag ${i + 1}`}`}>✕</button>
            )}
          </div>
        ))}
        {names.length < MAX_TEAMS && (
          <button className={styles.addTeamBtn} onClick={addTeam}>+ Lägg till lag</button>
        )}
      </div>

      <button className={styles.btnStart} onClick={() => onStart(validNames)} disabled={!canStart}>
        Starta spelet →
      </button>
      <Link to={backTo} className={styles.btnBack}>← Tillbaka</Link>
    </div>
  )
}

export function ScoreBar({ teams, children }: { teams: Team[]; children: ReactNode }) {
  return (
    <div className={styles.scoreBar}>
      {teams.map((t, i) => (
        <div key={i} className={styles.scoreTeam}>
          <span className={styles.scoreName}>{t.name}</span>
          <span className={styles.scorePoints}>{t.score}</span>
        </div>
      ))}
      <div className={styles.scoreRemaining}>{children}</div>
    </div>
  )
}

type TeamPickerProps = {
  label: string
  teams: Team[]
  onAward: (teamIdx: number) => void
  onNobody: () => void
}

export function TeamPicker({ label, teams, onAward, onNobody }: TeamPickerProps) {
  return (
    <div className={styles.picker}>
      <p className={styles.pickerLabel}>{label}</p>
      <div className={styles.teamButtons}>
        {teams.map((t, i) => (
          <button key={i} className={styles.teamBtn} onClick={() => onAward(i)}>
            {t.name}
          </button>
        ))}
      </div>
      <button className={styles.nobodyBtn} onClick={onNobody}>
        Ingen fick det — nästa
      </button>
    </div>
  )
}

export function HelpPopup({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  return (
    <div className={styles.helpOverlay} onClick={onClose}>
      <div className={styles.helpCard} role="dialog" aria-modal="true" aria-labelledby="help-title" onClick={e => e.stopPropagation()}>
        <button className={styles.helpClose} onClick={onClose} aria-label="Stäng">✕</button>
        <h2 id="help-title" className={styles.helpTitle}>Så funkar det</h2>
        <ol className={styles.helpList}>{children}</ol>
        <button className={styles.helpStart} onClick={onClose}>Nu kör vi!</button>
      </div>
    </div>
  )
}

type FinishedScreenProps = {
  teams: Team[]
  funnyLines: (winners: string, losers: string) => string[]
  backTo: string
  onRestart: () => void
}

const TIE_LINES = [
  'Oavgjort! Alla bjuder varandra på en runda.',
  'Helt jämnt. Utslagsfråga vid baren?',
  'Ingen vinnare, ingen förlorare. Bara törst.',
]

function joinNames(teams: Team[]) {
  return teams.map(t => t.name).join(' & ')
}

export function FinishedScreen({ teams, funnyLines, backTo, onRestart }: FinishedScreenProps) {
  const sorted = [...teams].sort((a, b) => b.score - a.score)
  const top = sorted[0].score
  const bottom = sorted[sorted.length - 1].score
  const allTied = top === bottom
  const winners = sorted.filter(t => t.score === top)
  const losers = sorted.filter(t => t.score === bottom)

  const [line] = useState(() =>
    allTied ? pickRandom(TIE_LINES) : pickRandom(funnyLines(joinNames(winners), joinNames(losers)))
  )

  return (
    <div className={styles.card}>
      <h1 className={styles.title}>SPELET SLUT!</h1>
      <p className={styles.winnerLine}>
        {allTied ? (
          <>Oavgjort — alla fick <span className={styles.highlight}>{top}</span> poäng</>
        ) : (
          <>
            {winners.length > 1 ? 'Delad vinst: ' : 'Vinnare: '}
            <span className={styles.highlight}>{joinNames(winners)}</span> med {top} poäng
          </>
        )}
      </p>
      <p className={styles.funnyLine}>{line}</p>
      <div className={styles.finalScores}>
        {sorted.map((t, i) => {
          const isWinner = t.score === top
          return (
            <div key={i} className={`${styles.finalRow} ${isWinner ? styles.finalRowWinner : ''}`}>
              <span className={styles.finalRank}>{sorted.findIndex(s => s.score === t.score) + 1}.</span>
              <span className={styles.finalName}>{t.name}</span>
              <span className={`${styles.finalScore} ${isWinner ? styles.highlight : ''}`}>{t.score} p</span>
            </div>
          )
        })}
      </div>
      <button className={styles.btnStart} onClick={onRestart}>Spela igen</button>
      <Link to={backTo} className={styles.btnBack}>← Välj annat quiz</Link>
    </div>
  )
}
