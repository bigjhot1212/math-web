import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { isCourseAvailable, MOCK_COURSE_OPENS_AT } from '../content/course-videos.ts'

test('Mock course opens at 23:58 Bangkok time and does not open early', () => {
  assert.equal(MOCK_COURSE_OPENS_AT, Date.parse('2026-12-02T16:58:00Z'))
  assert.equal(isCourseAvailable('hunter-exam-quest', MOCK_COURSE_OPENS_AT - 1), false)
  assert.equal(isCourseAvailable('hunter-exam-quest', MOCK_COURSE_OPENS_AT), true)
  assert.equal(isCourseAvailable('hunter-exam-quest', MOCK_COURSE_OPENS_AT + 1), true)
  assert.equal(isCourseAvailable('foundation-high-school', 0), true)
  assert.equal(isCourseAvailable('set', MOCK_COURSE_OPENS_AT), false)
  assert.equal(isCourseAvailable('not-a-course', MOCK_COURSE_OPENS_AT), false)
})
