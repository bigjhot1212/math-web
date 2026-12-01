import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { isHunterRankBetweenRounds, isHunterRankStartWindowOpen } from '../lib/hunter-ranking.ts'

test('ranking starts close and reopen at the requested Bangkok boundaries', () => {
  assert.equal(isHunterRankStartWindowOpen(new Date('2026-12-01T16:59:59.999Z')), true)
  assert.equal(isHunterRankStartWindowOpen(new Date('2026-12-01T17:00:00.000Z')), false)
  assert.equal(isHunterRankBetweenRounds(new Date('2026-12-09T16:59:59.999Z')), true)
  assert.equal(isHunterRankStartWindowOpen(new Date('2026-12-09T17:00:00.000Z')), true)
  assert.equal(isHunterRankBetweenRounds(new Date('2026-12-09T17:00:00.000Z')), false)
})
