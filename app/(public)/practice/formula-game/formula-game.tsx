'use client'

import Link from 'next/link'
import { Fragment, useEffect, useState } from 'react'
import { PLANS, visibleSteps } from './plans'
import QuestionCard from './question-card'
import { QUESTIONS, SHORTCUTS, type Level, type Question } from './questions'
import { TRAPS } from './traps'
import WorkingStep from './working-step'

const LEVELS: { id: Level; name: string; description: string }[] = [
  { id: 'start', name: 'เริ่มต้น', description: 'รู้จักแนวคิดและเลือกสูตรจากโจทย์สั้น' },
  { id: 'middle', name: 'ปานกลาง', description: 'เชื่อมวิธีคิดและสูตรหลายขั้น' },
  { id: 'challenge', name: 'ท้าทาย', description: 'โจทย์แนวข้อสอบ ฝึกเริ่มคิดเองโดยไม่บอกหัวข้อ' },
]

export default function FormulaGame() {
  const [level, setLevel] = useState<Level | null>(null)
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<Record<string, string[]>>({})
  const [fresh, setFresh] = useState<string | null>(null)
  const [feedback, setFeedback] = useState({ text: '', at: '' })
  const [trapped, setTrapped] = useState(false)
  const [tried, setTried] = useState<string[]>([])
  const [hint, setHint] = useState(0)
  const [planned, setPlanned] = useState<string[]>([])
  const [finished, setFinished] = useState(false)
  const questions = QUESTIONS.filter(question => question.level === level)
  const current = questions[index]
  const done = (current && picked[current.id]) ?? []
  const isDone = (question: Question) => picked[question.id]?.some(id => id === question.finish || id === SHORTCUTS[question.id]?.id) ?? false
  const shortcut = current && SHORTCUTS[current.id]
  const allSteps = current ? [...current.steps, ...(shortcut ? [shortcut] : [])] : []
  const otherWay = !shortcut ? [] : done.includes(shortcut.id) ? current.steps : [shortcut]
  const completed = Boolean(current && isDone(current))
  const passed = questions.map(isDone)
  const upcoming = [...questions.keys()].map(i => (index + 1 + i) % questions.length).find(i => !passed[i])
  const exam = current?.level === 'challenge'
  const planning = Boolean(current && PLANS[current.id] && !planned.includes(current.id))
  const nextStep = current?.steps.find(item => !done.includes(item.id) && (item.requires ?? []).every(id => done.includes(id)))
  const trap = current && TRAPS[current.id]?.path
  const wrong = current ? [...current.distractors, ...(TRAPS[current.id]?.more ?? []).map(([label, text, formula = '']) => ({ label, feedback: text, formula })), ...(trap ? [{ label: trap.label, feedback: '', formula: trap.formula }] : [])] : []
  // A fixed shuffle per question, so the right choice has no usual position.
  const hash = (value: string) => [...`${current.id}:${value}`].reduce((acc, char) => (acc * 31 + char.charCodeAt(0)) >>> 0, 7)
  const plans = current ? [...(PLANS[current.id] ?? [])].sort((a, b) => hash(a.label) - hash(b.label)) : []
  const options = current ? [...[...visibleSteps(current, done), ...(shortcut ? [shortcut] : [])].map(item => ({ ...item, valid: true, feedback: '' })), ...wrong.map(item => ({ ...item, id: `wrong-${item.label}`, valid: false }))].sort((a, b) => {
    return hash(a.id) - hash(b.id)
  }) : []

  // Load the maths fonts on the level screen so the first equation does not appear blank.
  useEffect(() => { for (const font of ['1em KaTeX_Main', 'italic 1em KaTeX_Math', '1em KaTeX_Size1', '1em KaTeX_Size2', '1em KaTeX_Size3', '1em KaTeX_Size4']) void document.fonts.load(font) }, [])

  function goTo(target: number) { setIndex(target); setFresh(null); setFeedback({ text: '', at: '' }); setTrapped(false); setHint(0) }
  function start(next: Level) {
    const set = QUESTIONS.filter(question => question.level === next)
    const firstOpen = set.findIndex(question => !isDone(question))
    if (firstOpen < 0) setPicked(Object.fromEntries(Object.entries(picked).filter(([id]) => !set.some(question => question.id === id))))
    setLevel(next); setFinished(false); goTo(Math.max(firstOpen, 0))
  }
  function next() { if (upcoming === undefined) setFinished(true); else goTo(upcoming) }
  const triedKey = (id: string) => `${current.id}:${id}`
  // A wrong turn looks like any other step until the student checks it or tries to build on it.
  function leaveTrap(at: string, opening: string) {
    if (!trap) return
    setTrapped(false); setTried([...tried, triedKey(`wrong-${trap.label}`)])
    setFeedback({ text: `${opening} “${trap.label}”: ${trap.why}`, at })
  }
  function pick(item: (typeof options)[number]) {
    if (trapped) leaveTrap(item.id, 'ไปต่อไม่ได้ ขั้นล่าสุดเป็นทางตัน')
    else if (item.valid) choose(item.id)
    else if (trap && item.id === `wrong-${trap.label}` && !tried.includes(triedKey(item.id))) { setTrapped(true); setFresh(null); setFeedback({ text: '', at: '' }) }
    else { setTried([...tried, triedKey(item.id)]); setFeedback({ text: item.feedback || trap?.why || '', at: item.id }) }
  }
  function checkLast() {
    if (trapped) leaveTrap('check', 'จับได้แล้ว! ขั้นนี้เป็นทางตัน')
    else setFeedback({ text: 'ขั้นล่าสุดใช้ได้ ไปต่อได้เลย', at: 'check' })
  }
  function choose(id: string) {
    const selected = allSteps.find(item => item.id === id)
    if (!selected) return
    if (done.includes(id)) { setFeedback({ text: 'ขั้นนี้ทำแล้ว ลองเลือกขั้นต่อไป', at: id }); return }
    if (selected.requires?.some(required => !done.includes(required))) { setFeedback({ text: selected.missing ?? 'ยังขาดข้อมูลบางอย่าง ลองหาข้อมูลที่จำเป็นก่อน', at: id }); return }
    setPicked({ ...picked, [current.id]: [...done, id] }); setFresh(id); setFeedback({ text: '', at: '' }); setHint(0)
  }

  const note = (at: string) => feedback.text && feedback.at === at && <p role="status" className="my-2 rounded-lg bg-accent p-4 leading-7">{feedback.text}</p>

  if (!level || finished) return <main className="mx-auto min-h-screen max-w-5xl px-5 py-10 sm:px-8">
    <Link href="/practice" className="text-sm font-semibold text-primary underline underline-offset-4">← กลับไปแบบฝึกหัด</Link>
    <div className="mt-8 max-w-2xl"><p className="font-semibold text-primary">แคลคูลัส · ชุดฝึก {QUESTIONS.length} ข้อ</p><h1 className="mt-3 font-heading text-3xl font-bold text-foreground sm:text-4xl">{finished ? 'จบชุดนี้แล้ว!' : 'เลือกสูตร แล้วไปต่อ'}</h1><p className="mt-4 leading-7 text-muted-foreground">อ่านโจทย์ เลือกว่าควรทำอะไรต่อ แล้วดูวิธีคิดทีละขั้น เกมช่วยคำนวณให้ และไม่กระทบแรงก์ฮันเตอร์</p></div>
    <div className="mt-8 grid gap-4 md:grid-cols-3">{LEVELS.map(item => <button key={item.id} onClick={() => start(item.id)} className="min-h-40 rounded-xl border border-border bg-card p-6 text-left hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"><span className="font-heading text-xl font-bold text-primary">{item.name}</span><span className="mt-3 block leading-6 text-muted-foreground">{item.description}</span><span className="mt-4 block text-sm font-semibold">เล่น {QUESTIONS.filter(question => question.level === item.id).length} ข้อ →</span></button>)}</div>
    <p className="mt-7 text-sm leading-6 text-muted-foreground">โจทย์แต่งใหม่อิงแนวข้อสอบ A-Level และ PAT1 ครอบคลุมลิมิต ความต่อเนื่อง อนุพันธ์ การประยุกต์ และอินทิกรัล ความคืบหน้าจะเริ่มใหม่เมื่อออกจากหน้า</p>
  </main>

  return <main className="mx-auto min-h-screen max-w-5xl px-5 py-8 sm:px-8">
    <button onClick={() => setLevel(null)} className="text-sm font-semibold text-primary underline underline-offset-4">← เลือกระดับใหม่</button>
    <QuestionCard question={current} levelName={LEVELS.find(item => item.id === level)?.name ?? ''} index={index} passed={passed} onSelect={goTo} />
    {planning ? <section className="mt-7"><h2 className="font-heading text-xl font-bold">ก่อนลงมือ: จะตอบข้อนี้ได้ ต้องรู้อะไรก่อน?</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">อ่านสิ่งที่โจทย์ถาม แล้วคิดย้อนกลับว่ายังขาดอะไร ลองคิดในใจก่อนกดเลือก</p>
      <div className="mt-4 grid gap-2">{plans.map(option => <Fragment key={option.label}><button onClick={() => { if (option.correct) setPlanned([...planned, current.id]); setFeedback({ text: option.feedback, at: option.correct ? 'plan' : `plan-${option.label}` }) }} className="min-h-12 rounded-lg border border-border bg-card px-4 py-3 text-left font-semibold hover:border-primary focus-visible:outline-2 focus-visible:outline-primary">{option.label}</button>{note(`plan-${option.label}`)}</Fragment>)}</div>
    </section> : <div className="mt-7 grid gap-8 md:grid-cols-2"><section><h2 className="font-heading text-xl font-bold">{completed ? 'ทำข้อนี้สำเร็จแล้ว' : exam && done.length === 0 && !trapped ? 'จะเริ่มจากตรงไหน?' : 'เลือกสิ่งที่ควรทำต่อ'}</h2><p className="mt-2 text-sm text-muted-foreground">{exam ? 'ระวังทางหลอก บางทางทดเลขออกมาดูดีแต่ไปต่อไม่ได้ ขั้นใหม่จะเพิ่มขึ้นมาเมื่อทำขั้นก่อนหน้าแล้ว' : trap ? 'ระวังทางหลอก บางทางทดเลขออกมาดูดีแต่ไปต่อไม่ได้' : 'เลือกวิธีที่ตรงกับสิ่งที่โจทย์ถาม'}</p><div className="mt-4 grid gap-2">{note('plan')}{options.map(item => <Fragment key={item.id}><button disabled={completed} onClick={() => pick(item)} className="rounded-lg border border-border bg-card px-4 py-3 text-left hover:border-primary focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-60"><span className="font-semibold">{item.label}</span>{(!exam || done.includes(item.id)) && <span className="ml-2 text-sm text-muted-foreground">{item.formula}</span>}{done.includes(item.id) && <span className="ml-2 text-sm text-primary">✓ ทำแล้ว</span>}{!item.valid && tried.includes(triedKey(item.id)) && <span className="ml-2 text-sm text-muted-foreground">ลองแล้ว ไปต่อไม่ได้</span>}</button>{note(item.id)}</Fragment>)}</div>{!completed && hint < 2 && <button onClick={() => setHint(hint + 1)} className="mt-4 min-h-11 font-semibold text-primary underline underline-offset-4">{hint === 0 ? 'ขอคำใบ้' : 'ยังไปต่อไม่ได้ ขอดูขั้นถัดไป'}</button>}{!completed && hint > 0 && <p className="mt-2 text-sm leading-6 text-muted-foreground">{current.hint}</p>}{!completed && hint > 1 && nextStep && <p className="mt-2 text-sm font-semibold leading-6 text-primary">ขั้นที่ทำได้ตอนนี้: {nextStep.label}</p>}</section>
    <section aria-live="polite" className={done.length > 0 || trapped ? 'order-first md:order-none' : undefined}><h2 className="font-heading text-xl font-bold">เส้นทางความคิด</h2>{done.length === 0 && !trapped ? <p className="mt-4 leading-7 text-muted-foreground">เลือกขั้นแรก แล้วผลการคำนวณจะปรากฏตรงนี้</p> : <ol className="mt-4 space-y-3">{done.map((id, i) => { const item = allSteps.find(step => step.id === id)!; return <WorkingStep key={`${current.id}-${id}`} fresh={id === fresh} questionId={current.id} step={item} number={i + 1} /> })}{trapped && trap && <WorkingStep key={`${current.id}-trap`} fresh questionId={current.id} number={done.length + 1} working={trap.work} step={{ id: 'trap', label: trap.label, formula: '', result: trap.claim }} />}</ol>}{!completed && trap && (done.length > 0 || trapped) && <button onClick={checkLast} className="mt-3 min-h-11 font-semibold text-primary underline underline-offset-4">เช็กว่าขั้นล่าสุดใช้ได้ไหม</button>}{note('check')}{completed && otherWay.length > 0 && <details className="mt-5 rounded-lg border border-border p-4"><summary className="min-h-11 cursor-pointer content-center font-semibold text-primary">ข้อนี้ทำได้อีกวิธี กดดู</summary><ol className="mt-3 space-y-3">{otherWay.map((item, i) => <WorkingStep key={`${current.id}-other-${item.id}`} fresh={false} questionId={current.id} step={item} number={i + 1} />)}</ol></details>}{completed && <div className="mt-5 rounded-lg bg-accent p-4"><strong>วางแผนได้ครบแล้ว!</strong><button onClick={next} className="mt-4 block min-h-11 rounded-lg bg-primary px-5 py-2 font-semibold text-primary-foreground">{upcoming === undefined ? 'จบชุด' : upcoming > index ? 'ข้อต่อไป →' : `ไปข้อ ${upcoming + 1} ที่ยังไม่ได้ทำ →`}</button></div>}</section></div>}
  </main>
}
