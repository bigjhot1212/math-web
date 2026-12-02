import 'server-only'
import { createClient } from '@/lib/supabase/server'
import { purchaseEntitlement } from '@/lib/course-expiry'
import { INTENSIVE_COURSE_ID, MOCK_COURSE_ID, mockCourseDiscount } from '@/lib/mock-discount'

export async function getMockDiscount(supabase: Awaited<ReturnType<typeof createClient>>, userId: string, topicIds: string[], code: string) {
  if (!topicIds.includes(MOCK_COURSE_ID)) {
    if (code.trim()) throw new Error('โค้ดนี้ใช้ได้เฉพาะคอร์ส Hunter Exam Quest')
    return { discount: 0, reason: null }
  }
  const { data, error } = await supabase.from('topic_purchases').select('purchased_at, payment_method').eq('user_id', userId).eq('topic_id', INTENSIVE_COURSE_ID).maybeSingle()
  if (error) throw new Error('ตรวจสอบสิทธิ์ส่วนลดไม่สำเร็จ กรุณาลองอีกครั้ง')
  return mockCourseDiscount(Boolean(data && purchaseEntitlement(data).active), code)
}
