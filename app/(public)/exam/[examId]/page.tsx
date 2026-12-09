'use client'

import { Dialog } from 'radix-ui'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import { ArrowLeft, ArrowRight, LogOut } from 'lucide-react'
import { Question } from '@/lib/types/question'
import { formatMathForDisplay } from '@/lib/format-math'
import { isHunterRankingReleased, isMonthlyRankExamType } from '@/lib/hunter-ranking'
import Scratchpad from '@/app/components/scratchpad'
import 'katex/dist/katex.min.css'

const InlineMath = dynamic(() => import('react-katex').then(m => m.InlineMath), { ssr: false })

type ExamData = {
  examId: string
  examType: string
  freshAttempt?: boolean
  questions: Question[]
  durationMinutes: number
  startedAt: string
}

const EXAM_DURATIONS: Record<string, number> = {
  ONET: 90,
  'A-Level': 90,
  PAT1: 180,
  'basic-diagnostic-v1': 90,
}

function renderText(text: string) {
  const parts = text.split(/(\$[^$]+\$)/)
  return parts.map((part, i) =>
    part.startsWith('$') && part.endsWith('$')
      ? <InlineMath key={i} math={formatMathForDisplay(part.slice(1, -1))} />
      : <span key={i}>{part}</span>
  )
}

function formatTime(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const sec = s % 60
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
}

export default function ExamRoomPage() {
  const { examId } = useParams<{ examId: string }>()
  const router = useRouter()

  const [examData, setExamData] = useState<ExamData | null>(null)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [current, setCurrent] = useState(0)
  const [timeLeft, setTimeLeft] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [showExitConfirm, setShowExitConfirm] = useState(false)

  const endTimeRef = useRef(0)
  const answersRef = useRef<Record<string, string>>({})
  const submittingRef = useRef(false)
  const leftExamPageRef = useRef(false)

  useEffect(() => {
    answersRef.current = answers
  }, [answers])

  useEffect(() => {
    let cancelled = false
    const controller = new AbortController()
    async function loadExam() {
      await Promise.resolve()
      // React may cancel and immediately replay this effect in development.
      // A cancelled run must not consume the one-time fresh-attempt marker.
      if (cancelled) return
      const cached = sessionStorage.getItem(`exam_${examId}`)
      if (cached) {
        const data = JSON.parse(cached) as ExamData
        const isMonthly = isMonthlyRankExamType(data.examType ?? '')
        if (isMonthly && !isHunterRankingReleased()) {
          sessionStorage.removeItem(`exam_${examId}`)
          router.replace('/exam')
          return
        }
        if (!isMonthly || data.freshAttempt) {
          if (isMonthly) sessionStorage.setItem(`exam_${examId}`, JSON.stringify({ ...data, freshAttempt: false }))
          if (!cancelled) {
            setExamData(data)
            endTimeRef.current = new Date(data.startedAt).getTime() + data.durationMinutes * 60 * 1000
            setTimeLeft(Math.max(0, endTimeRef.current - Date.now()))
          }
          return
        }
        sessionStorage.removeItem(`exam_${examId}`)
      }
      const response = await fetch(`/api/exam/${examId}`, { signal: controller.signal })
      const { session, questions } = await response.json()
      if (cancelled) return
      if (!session) {
        router.replace('/exam')
        return
      }
      if (session.submitted_at) {
        router.replace(`/exam/${examId}/result`)
        return
      }
      const durationMinutes = EXAM_DURATIONS[session.exam_type] ?? 90
      const data: ExamData = {
        examId: session.id,
        examType: session.exam_type,
        questions,
        durationMinutes,
        startedAt: session.started_at,
      }
      setExamData(data)
      endTimeRef.current = new Date(data.startedAt).getTime() + durationMinutes * 60 * 1000
      setTimeLeft(Math.max(0, endTimeRef.current - Date.now()))
      if (session.answers && Object.keys(session.answers).length > 0) setAnswers(session.answers)
    }
    loadExam().catch(error => {
      if (error instanceof DOMException && error.name === 'AbortError') return
      router.replace('/exam')
    })
    return () => {
      cancelled = true
      controller.abort()
    }
  }, [examId, router])

  const isMonthlyRankExam = Boolean(examData && isMonthlyRankExamType(examData.examType))

  useEffect(() => {
    if (!isMonthlyRankExam || Object.keys(answers).length === 0 || submittingRef.current) return
    const controller = new AbortController()
    fetch('/api/exam/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ examId, answers }),
      keepalive: true,
      signal: controller.signal,
    }).catch(() => undefined)
    return () => controller.abort()
  }, [answers, examId, isMonthlyRankExam])

  useEffect(() => {
    if (!isMonthlyRankExam) return
    const warnBeforeLeaving = (event: BeforeUnloadEvent) => {
      if (submittingRef.current) return
      event.preventDefault()
      event.returnValue = ''
    }
    const finalizeOnLeave = () => {
      if (submittingRef.current) return
      leftExamPageRef.current = true
      submittingRef.current = true
      const payload = JSON.stringify({ examId, answers: answersRef.current, finalizationReason: 'left_exam' })
      navigator.sendBeacon('/api/exam/submit', new Blob([payload], { type: 'application/json' }))
    }
    const handlePageRestore = (event: PageTransitionEvent) => {
      if (event.persisted && leftExamPageRef.current) router.replace(`/exam/${examId}/result`)
    }
    window.addEventListener('beforeunload', warnBeforeLeaving)
    window.addEventListener('pagehide', finalizeOnLeave)
    window.addEventListener('pageshow', handlePageRestore)
    return () => {
      window.removeEventListener('beforeunload', warnBeforeLeaving)
      window.removeEventListener('pagehide', finalizeOnLeave)
      window.removeEventListener('pageshow', handlePageRestore)
    }
  }, [examId, isMonthlyRankExam, router])

  const handleSubmit = useCallback(async (finalizationReason: 'submitted' | 'left_exam' | 'time_expired' = 'submitted') => {
    if (submittingRef.current) return
    submittingRef.current = true
    setSubmitting(true)
    try {
      const res = await fetch('/api/exam/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ examId, answers: answersRef.current, finalizationReason }),
      })
      if (res.ok) {
        sessionStorage.removeItem(`exam_${examId}`)
        router.push(`/exam/${examId}/result`)
      } else {
        submittingRef.current = false
        setSubmitting(false)
      }
    } catch {
      submittingRef.current = false
      setSubmitting(false)
    }
  }, [examId, router])

  const handleSubmitRef = useRef(handleSubmit)
  useEffect(() => {
    handleSubmitRef.current = handleSubmit
  }, [handleSubmit])

  useEffect(() => {
    if (!examData) return
    const interval = setInterval(() => {
      const remaining = Math.max(0, endTimeRef.current - Date.now())
      setTimeLeft(remaining)
      if (remaining === 0) {
        clearInterval(interval)
        handleSubmitRef.current('time_expired')
      }
    }, 1000)
    return () => clearInterval(interval)
  }, [examData])

  if (!examData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">กำลังโหลดข้อสอบ...</p>
      </div>
    )
  }

  const q = examData.questions[current]
  const answeredCount = Object.keys(answers).length
  const isLowTime = timeLeft < 5 * 60 * 1000
  const isCritical = timeLeft < 60 * 1000

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <h1 className="sr-only">สนามสอบจำลอง</h1>
      {/* Top bar */}
      <header className="exam-session-header sticky z-10 border-b border-border bg-background px-4 py-3 grid grid-cols-[minmax(0,1fr)_auto] gap-2 sm:flex sm:items-center sm:justify-between">
        <span className="text-sm text-muted-foreground">
          ตอบแล้ว{' '}
          <span className="font-medium text-foreground">{answeredCount}</span>
          /{examData.questions.length}
        </span>

        <span className={`font-mono text-xl font-semibold tabular-nums transition-colors ${isCritical ? 'text-red-700 animate-pulse' : isLowTime ? 'text-amber-700' : 'text-foreground'}`}>
          {formatTime(timeLeft)}
        </span>

        <div className="col-span-2 flex items-center justify-end gap-2 sm:col-auto">
          <button
            onClick={() => isMonthlyRankExam ? setShowExitConfirm(true) : router.push('/exam')}
            disabled={submitting}
            className="hidden sm:flex items-center gap-1.5 px-3 py-2 border border-border rounded-lg text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground disabled:opacity-50 transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            {isMonthlyRankExam ? 'ยุติการสอบ' : 'ออกจากข้อสอบ'}
          </button>
          <button
            onClick={() => isMonthlyRankExam ? setShowExitConfirm(true) : router.push('/exam')}
            disabled={submitting}
            aria-label="ออกจากข้อสอบ"
            className="sm:hidden p-2 border border-border rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground disabled:opacity-50 transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            onClick={() => setShowConfirm(true)}
            disabled={submitting}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 active:scale-[0.98] disabled:opacity-50 transition-all cursor-pointer disabled:cursor-not-allowed"
          >
            ส่งข้อสอบ
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar nav */}
        <aside className="hidden md:flex flex-col w-44 shrink-0 border-r border-border p-4 overflow-y-auto">
          <p className="text-xs text-muted-foreground mb-3">นำทางข้อสอบ</p>
          <div className="grid grid-cols-4 gap-1.5">
            {examData.questions.map((qn, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-8 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  i === current
                    ? 'bg-primary text-primary-foreground '
                    : answers[qn.id]
                    ? 'bg-primary/15 text-primary hover:bg-primary/25'
                    : 'border border-border text-muted-foreground hover:bg-accent'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </aside>

        {/* Question area */}
        <main className="flex-1 overflow-y-auto p-6 md:p-10">
          <div className="max-w-2xl mx-auto">
            <div className="mb-6">
              <span className="text-sm text-muted-foreground font-medium">ข้อที่ {current + 1}</span>
            </div>

            <div className="mb-8 text-base leading-relaxed text-foreground">
              {renderText(q.content.text)}
            </div>

            {q.content.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={q.content.image} alt={`ภาพประกอบโจทย์ข้อ ${current + 1}`} className="mb-8 max-h-96 max-w-full rounded-lg bg-white object-contain" />
            )}

            <Scratchpad
              key={`exam-${examId}-${q.id}`}
              storageKey={`exam:${examId}:${q.id}`}
              title={`กระดาษทด · ข้อ ${current + 1}`}
              question={(
                <div className="space-y-3">
                  {q.content.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={q.content.image}
                      alt={`โจทย์ข้อ ${current + 1}`}
                      className="max-h-56 max-w-full rounded-lg bg-white object-contain"
                    />
                  )}
                  <div>{renderText(q.content.text)}</div>
                </div>
              )}
            />

            {q.content.choices && (
              <div className="flex flex-col gap-3">
                {Object.entries(q.content.choices).map(([key, value]) => {
                  const selected = answers[q.id] === key
                  return (
                    <button
                      key={key}
                      onClick={() => setAnswers(prev => ({ ...prev, [q.id]: key }))}
                      className={`flex items-center gap-3 p-4 rounded-lg border text-left w-full transition-all cursor-pointer ${
                        selected
                          ? 'border-primary bg-primary/10 '
                          : 'border-border hover:border-primary/50 hover:bg-accent/50'
                      }`}
                    >
                      <span className={`font-semibold text-sm w-6 shrink-0 uppercase ${selected ? 'text-primary' : 'text-muted-foreground'}`}>
                        {key}.
                      </span>
                      <span className="text-sm text-foreground">{renderText(value as string)}</span>
                    </button>
                  )
                })}
              </div>
            )}

            {q.type === 'short-answer' && !q.content.choices && (
              <div className="rounded-lg border border-primary/25 bg-primary/5 p-5">
                <label htmlFor={`answer-${q.id}`} className="block text-sm font-medium text-foreground mb-2">
                  ระบายคำตอบที่เป็นตัวเลข
                </label>
                <input
                  id={`answer-${q.id}`}
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  value={answers[q.id] ?? ''}
                  onChange={event => setAnswers(prev => ({ ...prev, [q.id]: event.target.value }))}
                  placeholder="กรอกคำตอบ เช่น 12 หรือ 3.5"
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-lg font-mono text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
                <p className="mt-2 text-xs text-muted-foreground">กรอกเฉพาะตัวเลข ไม่ต้องใส่หน่วย</p>
              </div>
            )}

            <div className="flex justify-between mt-10">
              <button
                onClick={() => setCurrent(c => Math.max(0, c - 1))}
                disabled={current === 0}
                className="flex items-center gap-1.5 px-4 py-2 text-sm border border-border rounded-lg hover:bg-accent transition-colors disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                ก่อนหน้า
              </button>
              {current < examData.questions.length - 1 ? (
                <button
                  onClick={() => setCurrent(c => c + 1)}
                  className="flex items-center gap-1.5 px-4 py-2 text-sm bg-primary text-primary-foreground rounded-lg hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
                >
                  ถัดไป
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  onClick={() => setShowConfirm(true)}
                  className="px-4 py-2 text-sm bg-primary text-primary-foreground rounded-lg hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
                >
                  ส่งข้อสอบ
                </button>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Mobile question nav */}
      <div className="md:hidden border-t border-border bg-background p-3 overflow-x-auto">
        <div className="flex gap-1.5 w-max">
          {examData.questions.map((qn, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-8 w-8 shrink-0 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                i === current
                  ? 'bg-primary text-primary-foreground '
                  : answers[qn.id]
                  ? 'bg-primary/15 text-primary'
                  : 'border border-border text-muted-foreground'
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Confirm modal */}
      <Dialog.Root open={showConfirm} onOpenChange={setShowConfirm}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-lg border border-border bg-card p-6">
            <Dialog.Title className="text-lg font-heading font-semibold mb-2 text-foreground">ยืนยันการส่งข้อสอบ</Dialog.Title>
            <Dialog.Description className="text-sm text-muted-foreground mb-1">
              คุณตอบแล้ว{' '}
              <span className="font-medium text-foreground">{answeredCount}</span>{' '}
              จาก{' '}
              <span className="font-medium text-foreground">{examData.questions.length}</span>{' '}
              ข้อ
            </Dialog.Description>
            {answeredCount < examData.questions.length && (
              <p className="text-sm text-amber-700 mb-4">
                ยังมี {examData.questions.length - answeredCount} ข้อที่ยังไม่ได้ตอบ
              </p>
            )}
            <div className="flex gap-3 mt-5">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 px-4 py-2 text-sm border border-border rounded-lg hover:bg-accent transition-colors cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                onClick={() => { setShowConfirm(false); handleSubmit() }}
                disabled={submitting}
                className="flex-1 px-4 py-2 text-sm bg-primary text-primary-foreground rounded-lg hover:opacity-90 active:scale-[0.98] disabled:opacity-50 transition-all cursor-pointer disabled:cursor-not-allowed"
              >
                {submitting ? 'กำลังส่ง...' : 'ยืนยัน'}
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <Dialog.Root open={showExitConfirm} onOpenChange={setShowExitConfirm}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-lg border border-border bg-card p-6">
            <Dialog.Title className="text-lg font-heading font-semibold text-foreground">ยุติข้อสอบและคิดคะแนนตอนนี้?</Dialog.Title>
            <Dialog.Description className="mt-2 text-sm leading-6 text-muted-foreground">
              ข้อสอบจัดอันดับทำได้เดือนละครั้ง หากออกตอนนี้ ระบบจะคิดคะแนนจาก {answeredCount} ข้อที่ตอบไว้ ข้อผิดจะถูกหักตามประเภท และข้อที่ยังไม่ตอบได้ 0 คะแนน
            </Dialog.Description>
            <div className="mt-5 flex gap-3">
              <button
                onClick={() => setShowExitConfirm(false)}
                className="flex-1 rounded-lg border border-border px-4 py-2 text-sm hover:bg-accent"
              >
                ทำต่อ
              </button>
              <button
                onClick={() => { setShowExitConfirm(false); handleSubmit('left_exam') }}
                disabled={submitting}
                className="flex-1 rounded-lg bg-destructive px-4 py-2 text-sm font-medium text-destructive-foreground hover:opacity-90 disabled:opacity-50"
              >
                {submitting ? 'กำลังส่ง...' : 'ส่งคะแนนและออก'}
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  )
}
