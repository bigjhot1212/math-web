import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { mockCourseDiscount } from '../lib/mock-discount.ts'

test('Mock discounts select the best eligible offer without stacking', () => {
  assert.equal(mockCourseDiscount(false, '').discount, 0)
  assert.equal(mockCourseDiscount(false, ' mankind ').discount, 50)
  assert.equal(mockCourseDiscount(true, '').discount, 150)
  assert.equal(mockCourseDiscount(true, 'MANKIND').discount, 150)
  assert.throws(() => mockCourseDiscount(false, 'WRONG'), /โค้ดส่วนลดไม่ถูกต้อง/)
})
