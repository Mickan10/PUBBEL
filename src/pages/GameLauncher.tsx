import { useParams, Link } from 'react-router-dom'
import { packs } from '../data/questions'
import page from '../styles/page.module.css'
import QuizGame from './QuizGame'
import JeopardyGame from './JeopardyGame'
import SangfallanGame from './SangfallanGame'

export default function GameLauncher() {
  const { category = '', packId = '' } = useParams<{ category: string; packId: string }>()
  const pack = (packs[category] ?? []).find(p => p.id === packId)

  if (!pack) {
    return (
      <main className={page.wrapper}>
        <div className={page.inner}>
          <h1 className={page.title}>QUIZ SAKNAS</h1>
          <p className={page.lead}>Det här quizet finns inte, eller har flyttats.</p>
          <Link to="/" className={page.btn} style={{ marginTop: '2rem' }}>← Till startsidan</Link>
        </div>
      </main>
    )
  }

  if (pack.type === 'quiz') return <QuizGame pack={pack} category={category} />
  if (pack.type === 'sangfallan') return <SangfallanGame pack={pack} category={category} />
  return <JeopardyGame pack={pack} category={category} />
}
