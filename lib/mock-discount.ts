export const MOCK_COURSE_ID = 'hunter-exam-quest'
export const INTENSIVE_COURSE_ID = 'a-level-math-1-intensive'

export function mockCourseDiscount(hasIntensive: boolean, code: string) {
  const normalized = code.trim().toUpperCase()
  if (normalized && normalized !== 'MANKIND') throw new Error('โค้ดส่วนลดไม่ถูกต้อง')
  const codeDiscount = normalized === 'MANKIND' ? 50 : 0
  const memberDiscount = hasIntensive ? 150 : 0
  const discount = Math.max(codeDiscount, memberDiscount)
  return { discount, reason: discount === 150 ? 'ส่วนลดสำหรับนักเรียนคอร์สตะลุยโจทย์' : discount === 50 ? 'โค้ด MANKIND' : null }
}
