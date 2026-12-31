import type { CSSProperties } from 'react'
import Image from 'next/image'
import { Check, Compass } from 'lucide-react'
import { CARDS } from './cards'
import type { Level, Question } from './questions'
import { Line, Tex } from './tex'
import styles from './question-card.module.css'

const SCENES: Record<Level, string> = {
  start: '/adventure/curves.webp',
  middle: '/adventure/crystal.webp',
  challenge: '/adventure/clockwork.webp',
}

const SET_SIZE = 10

type Props = { question: Question; levelName: string; index: number; passed: boolean[]; onSelect: (index: number) => void }

export default function QuestionCard({ question, levelName, index, passed, onSelect }: Props) {
  const total = passed.length
  const completed = passed[index]
  // Long levels show ten numbers at a time, so the question itself stays near the top of the screen.
  const paged = total > 21
  const first = paged ? Math.floor(index / SET_SIZE) * SET_SIZE : 0
  const shown = paged ? passed.slice(first, first + SET_SIZE) : passed
  const columns = paged ? SET_SIZE : total > 14 ? Math.ceil(total / 2) : total
  const smallColumns = paged ? 5 : 7
  const card = CARDS[question.id] ?? { given: [], ask: question.prompt }
  return <>
    {paged && <div role="group" aria-label="เลือกชุด" className={styles.sets}>
      {Array.from({ length: Math.ceil(total / SET_SIZE) }, (_, n) => n * SET_SIZE).map(from => {
        const set = passed.slice(from, from + SET_SIZE)
        const open = set.indexOf(false)
        return <button key={from} type="button" aria-pressed={from === first} onClick={() => { if (from !== first) onSelect(from + Math.max(open, 0)) }}>
          {from + 1}–{from + set.length}<small>ทำแล้ว {set.filter(Boolean).length}</small>
        </button>
      })}
    </div>}
    <nav aria-label="เลือกข้อ"><ol className={styles.trail} style={{ '--columns': columns, '--small-columns': smallColumns } as CSSProperties}>
      {shown.map((isPassed, offset) => { const i = first + offset; return <li key={i} data-first={offset % columns === 0 || undefined} data-first-small={offset % smallColumns === 0 || undefined}>
        <button type="button" onClick={() => onSelect(i)} aria-current={i === index ? 'step' : undefined} aria-label={`ข้อ ${i + 1}${isPassed ? ' ทำแล้ว' : ''}`} data-passed={isPassed || undefined}>
          <span>{i + 1}{isPassed && <Check aria-hidden="true" />}</span>
        </button>
      </li> })}
    </ol></nav>
    <section className={styles.card} aria-labelledby="question-topic">
      <div className={styles.scene}>
        <Image src={SCENES[question.level]} alt="" fill sizes="(max-width: 1024px) 100vw, 960px" priority />
        <div className={styles.title}>
          <p>{levelName} · ข้อ {index + 1} / {total}</p>
          <h1 id="question-topic">{question.level === 'challenge' && !completed ? 'เริ่มคิดจากตรงไหนดี?' : question.topic}</h1>
        </div>
      </div>
      {card.given.length > 0 && <div className={styles.given}>
        {card.given.map(line => line.startsWith('$$') ? <div key={line} className={styles.equation}><Tex value={line.slice(2)} display /></div> : <p key={line}><Line value={line} /></p>)}
      </div>}
      <div className={styles.ask} data-done={completed || undefined}>
        <span className={styles.badge}>{completed ? <Check aria-hidden="true" /> : <Compass aria-hidden="true" />}</span>
        <p><span className={styles.askLabel}>{completed ? 'ภารกิจสำเร็จ' : 'ภารกิจของข้อนี้'}</span><Line value={card.ask} /></p>
      </div>
    </section>
  </>
}
