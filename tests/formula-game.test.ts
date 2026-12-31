import test from 'node:test'
import assert from 'node:assert/strict'
import { QUESTIONS } from '../app/(public)/practice/formula-game/questions.ts'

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
    const labels = [...q.steps, ...q.distractors].map(option => option.label)
    assert.equal(new Set(labels).size, labels.length, q.id)
    assert.ok(q.distractors.length > 0 && q.distractors.every(option => option.feedback), q.id)
  }
})
