import test from 'node:test'
import assert from 'node:assert/strict'
import katex from 'katex'
import { CARDS } from '../app/(public)/practice/formula-game/cards.ts'
import { WORK } from '../app/(public)/practice/formula-game/work.ts'
import { TRAPS } from '../app/(public)/practice/formula-game/traps.ts'
import { PLANS, visibleSteps } from '../app/(public)/practice/formula-game/plans.ts'
import { QUESTIONS, SHORTCUTS } from '../app/(public)/practice/formula-game/questions.ts'

test('every question has a reachable final step and valid unique dependencies', () => {
  assert.equal(new Set(QUESTIONS.map(q => q.id)).size, QUESTIONS.length)
  for (const q of QUESTIONS) {
    const ids = new Set(q.steps.map(step => step.id))
    assert.equal(ids.size, q.steps.length, q.id)
    assert.ok(ids.has(q.finish), q.id)
    for (const step of q.steps) for (const dependency of step.requires ?? []) assert.ok(ids.has(dependency), `${q.id}: ${dependency}`)
    const reached = new Set<string>()
    for (let i = 0; i < q.steps.length; i++) for (const step of q.steps) if ((step.requires ?? []).every(id => reached.has(id))) reached.add(step.id)
    assert.ok(reached.has(q.finish), q.id)
  }
})

test('independent steps do not force a single order', () => {
  const tangent = QUESTIONS.find(q => q.id === 'm5')!
  assert.deepEqual(tangent.steps.find(s => s.id === 'point')?.requires ?? [], [])
  assert.deepEqual(tangent.steps.find(s => s.id === 'diff')?.requires ?? [], [])
  assert.deepEqual(new Set(tangent.steps.find(s => s.id === 'line')?.requires), new Set(['point', 'slope']))
  const continuity = QUESTIONS.find(q => q.id === 'c1')!
  for (const id of ['left', 'right', 'value']) assert.deepEqual(continuity.steps.find(s => s.id === id)?.requires ?? [], [])
})

test('every playable order reaches the finish without a dead end', () => {
  for (const q of QUESTIONS) {
    const pending: string[][] = [[]]
    while (pending.length) {
      const done = pending.pop()!
      if (done.includes(q.finish)) {
        assert.equal(done.length, q.steps.length, `${q.id}: finished early via ${done.join(' > ')}`)
        continue
      }
      const open = q.steps.filter(s => !done.includes(s.id) && (s.requires ?? []).every(id => done.includes(id)))
      assert.ok(open.length > 0, `${q.id}: stuck after ${done.join(' > ')}`)
      for (const s of open) pending.push([...done, s.id])
    }
  }
})

test('blocked steps explain what is missing and every button is distinct', () => {
  for (const q of QUESTIONS) {
    for (const s of q.steps) if (s.requires?.length) assert.ok(s.missing, `${q.id}: ${s.id}`)
    const labels = [...q.steps, ...(SHORTCUTS[q.id] ? [SHORTCUTS[q.id]] : []), ...q.distractors, ...TRAPS[q.id].more.map(([label]) => ({ label })), ...(TRAPS[q.id].path ? [TRAPS[q.id].path!] : [])].map(option => option.label)
    assert.equal(new Set(labels).size, labels.length, q.id)
    assert.ok(q.distractors.length > 0 && q.distractors.every(option => option.feedback), q.id)
  }
})

test('a shortcut belongs to a real question, needs no other step and gives the same answer', () => {
  for (const [id, shortcut] of Object.entries(SHORTCUTS)) {
    const q = QUESTIONS.find(item => item.id === id)
    assert.ok(q && !shortcut.requires?.length && !q.steps.some(s => s.id === shortcut.id), id)
    assert.equal(WORK[id][shortcut.id].at(-1), WORK[id][q.finish].at(-1), id)
  }
})

test('every question has enough traps, and no false path reaches the real answer', () => {
  assert.deepEqual(Object.keys(TRAPS).sort(), QUESTIONS.map(q => q.id).sort())
  const plain = (tex: string) => (tex.startsWith('~') ? tex : tex.split('=').at(-1)!).replace(/[\s$]|\\d?frac/g, '')
  for (const q of QUESTIONS) {
    const { path, more } = TRAPS[q.id]
    assert.ok(q.distractors.length + more.length + (path ? 1 : 0) >= (q.level === 'challenge' ? 6 : 4), q.id)
    assert.ok(more.every(([label, feedback, formula]) => label && feedback && (q.level === 'challenge' || formula)), q.id)
    assert.equal(Boolean(path), q.level !== 'start', q.id)
    if (!path) continue
    assert.ok(path.work.length >= 2 && path.claim && path.why, q.id)
    assert.notEqual(plain(path.work.at(-1)!), plain(WORK[q.id][q.finish].at(-1)!), q.id)
    for (const line of path.work) for (const tex of line.startsWith('~') ? line.split('$').filter((_, i) => i % 2) : [line]) assert.doesNotThrow(() => katex.renderToString(tex, { throwOnError: true, strict: 'ignore' }), `${q.id}: ${tex}`)
  }
})

test('typeset cards render and keep every number from the prompt', () => {
  const plain = (text: string) => text
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => ` ${'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)} `)
    .replace(/[₀-₉]/g, c => ` ${c.charCodeAt(0) - 0x2080} `)
  const numbers = (text: string) => [...new Set(plain(text).match(/\d+/g) ?? [])].sort()
  assert.deepEqual(Object.keys(CARDS).sort(), QUESTIONS.map(q => q.id).sort())
  for (const q of QUESTIONS) {
    const lines = [...CARDS[q.id].given, CARDS[q.id].ask]
    for (const line of lines) {
      const math = line.startsWith('$$') ? [line.slice(2)] : line.split('$').filter((_, i) => i % 2)
      assert.equal(line.startsWith('$$') || line.split('$').length % 2 === 1, true, `${q.id}: unbalanced $`)
      for (const tex of math) assert.doesNotThrow(() => katex.renderToString(tex, { throwOnError: true, strict: 'ignore' }), `${q.id}: ${tex}`)
    }
    const text = lines.join(' ').replace(/\\\\\[\d+pt\]/g, ' ').replace(/([_^])(\d)/g, '$1 $2 ')
    assert.deepEqual(numbers(text), numbers(q.prompt), q.id)
  }
})

test('every step has working that renders', () => {
  for (const q of QUESTIONS) {
    assert.deepEqual(Object.keys(WORK[q.id] ?? {}).sort(), [...q.steps, ...(SHORTCUTS[q.id] ? [SHORTCUTS[q.id]] : [])].map(s => s.id).sort(), q.id)
    for (const [id, lines] of Object.entries(WORK[q.id])) {
      assert.ok(lines.length >= 2, `${q.id}: ${id}`)
      for (const line of lines) {
        if (line.startsWith('~')) assert.equal(line.split('$').length % 2, 1, `${q.id}: ${line}`)
        for (const tex of line.startsWith('~') ? line.split('$').filter((_, i) => i % 2) : [line]) assert.doesNotThrow(() => katex.renderToString(tex, { throwOnError: true, strict: 'ignore' }), `${q.id}: ${tex}`)
      }
    }
  }
})

test('challenge questions ask for a plan and do not reveal later steps', () => {
  const challenge = QUESTIONS.filter(q => q.level === 'challenge')
  assert.deepEqual(Object.keys(PLANS).sort(), challenge.map(q => q.id).sort())
  for (const q of challenge) {
    assert.equal(PLANS[q.id].filter(option => option.correct).length, SHORTCUTS[q.id] ? 2 : 1, q.id)
    assert.ok(PLANS[q.id].length === 5 && new Set(PLANS[q.id].map(option => option.label)).size === 5 && q.distractors.length >= 3 && q.steps.length >= 3, q.id)
    assert.ok(!visibleSteps(q, []).some(s => s.requires?.length), q.id)
    // Choosing any open step must always leave another open step visible until the finish.
    const pending: string[][] = [[]]
    while (pending.length) {
      const done = pending.pop()!
      if (done.includes(q.finish)) continue
      const open = visibleSteps(q, done).filter(s => !done.includes(s.id) && (s.requires ?? []).every(id => done.includes(id)))
      assert.ok(open.length > 0, `${q.id}: ${done.join(' > ')}`)
      for (const s of open) pending.push([...done, s.id])
    }
  }
})
