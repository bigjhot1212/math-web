import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { RotateCcw } from 'lucide-react'
import type { Step } from './questions'
import { Line, Tex } from './tex'
import { WORK } from './work'
import styles from './working-step.module.css'

type Props = { questionId: string; step: Step; number: number; fresh: boolean; working?: string[] }

export default function WorkingStep({ questionId, step, number, fresh, working }: Props) {
  // Only a step the student has just picked writes itself out; steps from a revisited question appear complete.
  const [picked] = useState(fresh)
  const [run, setRun] = useState(0)
  const item = useRef<HTMLLIElement>(null)
  const lines = working ?? WORK[questionId]?.[step.id] ?? []

  // Bring a newly picked step into view, mainly on phones where buttons fill the screen.
  useEffect(() => {
    if (!picked) return
    const box = item.current?.getBoundingClientRect()
    if (!box || (box.top >= 92 && box.bottom <= window.innerHeight)) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    item.current?.scrollIntoView({ block: 'start', behavior: reduced ? 'auto' : 'smooth' })
  }, [picked])

  return <li ref={item} className={styles.step}>
    <div className={styles.head}>
      <strong>ขั้นที่ {number} · {step.label}</strong>
      <button type="button" onClick={() => setRun(run + 1)} aria-label={`ดูวิธีทดขั้นที่ ${number} อีกครั้ง`}><RotateCcw aria-hidden="true" /></button>
    </div>
    <div key={run} data-still={(!picked && run === 0) || undefined} style={{ '--lines': lines.length } as CSSProperties}>
      <div className={styles.board}>
        {lines.map((line, i) => <div key={i} className={styles.row}>
          <span className={styles.line} style={{ '--i': i } as CSSProperties} data-result={i === lines.length - 1 || undefined}>
            <span className={styles.ink} data-math={!line.startsWith('~') || undefined}>{line.startsWith('~') ? <Line value={line.slice(1)} /> : <Tex value={`\\displaystyle ${line}`} />}</span>
            <span className={styles.pen} aria-hidden="true" />
          </span>
        </div>)}
      </div>
      <p className={styles.reason}>{step.result}</p>
    </div>
  </li>
}
