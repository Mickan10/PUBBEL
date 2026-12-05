import { useState } from 'react'
import { JeopardyPack, categoryMeta } from '../data/questions'
import { blurActiveElement, themeStyle } from '../utils'
import { Team, DEFAULT_TEAMS, TeamSetup, ScoreBar, TeamPicker, HelpPopup, FinishedScreen } from '../components/TeamGame'
import AbortLink from '../components/AbortLink'
import styles from './JeopardyGame.module.css'

type Phase = 'setup' | 'board' | 'clue' | 'finished'

function cellKey(catIdx: number, clueIdx: number) { return `${catIdx}-${clueIdx}` }

function funnyLines(winner: string, loser: string) {
  return [
    `${loser} bjuder laget på en runda. Det är bara rimligt.`,
    `${loser} diskar efter festen. Inga diskussioner.`,
    `${loser} hämtar nästa beställning. Tack på förhand.`,
    `Grattis ${winner}! ${loser} tar hand om notan.`,
    `${loser} sjunger en sång valfritt — vinnarna väljer låt.`,
    `${loser} berättar ett skämt. Det måste vara dåligt.`,
    `${loser} gör en pushup per förlorad poäng. Lycka till.`,
    `${winner} väljer nästa ställe. ${loser} betalar taxin.`,
  ]
}

export default function JeopardyGame({ pack, category }: { pack: JeopardyPack; category: string }) {
  const meta = categoryMeta[category]
  const backTo = `/quiz/${category}`

  const [phase,      setPhase]      = useState<Phase>('setup')
  const [teams,      setTeams]      = useState<Team[]>([])
  const [used,       setUsed]       = useState<Set<string>>(new Set())
  const [activeCell, setActiveCell] = useState<{ catIdx: number; clueIdx: number } | null>(null)
  const [showAnswer, setShowAnswer] = useState(false)
  const [showHelp,   setShowHelp]   = useState(false)

  const totalCells = pack.categories.length * pack.points.length

  function startGame(names: string[]) {
    setTeams(names.map(name => ({ name, score: 0 })))
    setUsed(new Set())
    setPhase('board')
    setShowHelp(true)
  }

  function openClue(catIdx: number, clueIdx: number) {
    if (used.has(cellKey(catIdx, clueIdx))) return
    setActiveCell({ catIdx, clueIdx })
    setShowAnswer(false)
    setPhase('clue')
  }

  function awardPoints(teamIdx: number) {
    if (!activeCell) return
    const points = pack.points[activeCell.clueIdx]
    setTeams(prev => prev.map((t, i) => i === teamIdx ? { ...t, score: t.score + points } : t))
    closeClue()
  }

  function closeClue() {
    if (!activeCell) return
    blurActiveElement()
    setUsed(prev => new Set(prev).add(cellKey(activeCell.catIdx, activeCell.clueIdx)))
    setActiveCell(null)
    setShowAnswer(false)
    setPhase(used.size + 1 >= totalCells ? 'finished' : 'board')
  }

  if (phase === 'setup') return (
    <main className={styles.wrapper} style={themeStyle(meta)}>
      <TeamSetup
        badge={`${meta.label} — Svaret är!`}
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

  const clue = activeCell && pack.categories[activeCell.catIdx].clues[activeCell.clueIdx]

  return (
    <main className={styles.wrapper} style={themeStyle(meta)}>
      <div className={styles.boardArea}>
        <AbortLink to={backTo} />
        <ScoreBar teams={teams}>{totalCells - used.size} kvar</ScoreBar>

        <div className={styles.board}
          style={{
            gridTemplateColumns: `repeat(${pack.categories.length}, 1fr)`,
            gridTemplateRows: `auto repeat(${pack.points.length}, 1fr)`,
          }}>
          {pack.categories.map((cat, catIdx) => (
            <div key={catIdx} className={styles.categoryHeader}>{cat.name}</div>
          ))}
          {pack.points.map((points, clueIdx) =>
            pack.categories.map((cat, catIdx) => {
              const key = cellKey(catIdx, clueIdx)
              const isUsed = used.has(key)
              return (
                <button
                  key={key}
                  className={`${styles.cell} ${isUsed ? styles.cellUsed : ''}`}
                  onClick={() => openClue(catIdx, clueIdx)}
                  disabled={isUsed}
                  aria-label={isUsed ? `${cat.name} ${points}, redan spelad` : `${cat.name} för ${points} poäng`}
                >
                  {isUsed ? '—' : points}
                </button>
              )
            })
          )}
        </div>
      </div>

      {showHelp && phase === 'board' && (
        <HelpPopup onClose={() => setShowHelp(false)}>
          <li>Klicka på en ruta med poäng för att öppna en fråga.</li>
          <li>Klicka på <strong>"Visa rätt fråga"</strong> för att se svaret.</li>
          <li>Välj vilket lag som svarade rätt — eller "Ingen fick det" om inget lag svarade rätt.</li>
        </HelpPopup>
      )}

      {phase === 'clue' && activeCell && clue && (
        <div className={styles.overlay}>
          <div className={styles.clueCard} role="dialog" aria-modal="true">
            <div className={styles.clueHeader}>
              <span className={styles.clueCategory}>{pack.categories[activeCell.catIdx].name}</span>
              <span className={styles.cluePoints}>{pack.points[activeCell.clueIdx]} p</span>
            </div>

            <p className={styles.clueText}>{clue.answer}</p>

            {showAnswer ? (
              <p className={styles.correctAnswer}>✓ {clue.question}</p>
            ) : (
              <button className={styles.revealBtn} onClick={() => setShowAnswer(true)}>
                Visa rätt fråga
              </button>
            )}

            <TeamPicker label="VILKET LAG SVARADE RÄTT?" teams={teams} onAward={awardPoints} onNobody={closeClue} />
          </div>
        </div>
      )}
    </main>
  )
}
