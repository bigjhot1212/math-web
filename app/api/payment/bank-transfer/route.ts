import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { COURSES, BUNDLES, isCourseAvailable } from '@/content/course-videos'
import { notifyNewBankTransfer } from '@/lib/admin-notifications'
import { getMockDiscount } from '@/lib/mock-discount-server'

export async function POST(request: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'กรุณาเข้าสู่ระบบก่อน' }, { status: 401 })

  const form = await request.formData()
  const type = form.get('type')
  const id = form.get('id')
  const slip = form.get('slip')
  const code = form.get('code')
  const expectedAmount = form.get('expectedAmount')

  if ((type !== 'topic' && type !== 'bundle' && type !== 'cart') || typeof id !== 'string' || !(slip instanceof File)) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  let amountThb: number
  let topicId: string | null = null
  let bundleId: string | null = null

  if (type === 'topic') {
    const course = COURSES[id]
    if (!course || !isCourseAvailable(id)) return NextResponse.json({ error: 'Invalid topic' }, { status: 400 })

    const { data: existing } = await supabase
      .from('topic_purchases')
      .select('id')
      .eq('user_id', user.id)
      .eq('topic_id', id)
      .single()
    if (existing) return NextResponse.json({ error: 'ซื้อบทนี้ไปแล้ว' }, { status: 400 })

    amountThb = course.price ?? 390
    topicId = id
  } else if (type === 'bundle') {
    const bundle = BUNDLES[id]
    if (!bundle) return NextResponse.json({ error: 'Invalid bundle' }, { status: 400 })

    const { data: existing } = await supabase
      .from('topic_purchases')
      .select('topic_id')
      .eq('user_id', user.id)
      .in('topic_id', bundle.topicIds)
    if (existing && existing.length > 0) {
      return NextResponse.json({ error: 'คุณซื้อบางบทในชุดนี้ไปแล้ว' }, { status: 400 })
    }

    amountThb = bundle.price
    bundleId = id
  } else {
    const requestedIds = [...new Set(id.split(',').filter(Boolean))]
    if (requestedIds.length === 0) return NextResponse.json({ error: 'Invalid cart' }, { status: 400 })

    const { data: existing } = await supabase
      .from('topic_purchases')
      .select('topic_id')
      .eq('user_id', user.id)
      .in('topic_id', requestedIds)
    const ownedIds = new Set(existing?.map((r) => r.topic_id) ?? [])

    const validIds = requestedIds.filter((tid) => isCourseAvailable(tid) && !ownedIds.has(tid))
    if (validIds.length === 0) return NextResponse.json({ error: 'ไม่มีคอร์สที่สามารถซื้อได้ในตะกร้า' }, { status: 400 })

    amountThb = validIds.reduce((sum, tid) => sum + (COURSES[tid].price ?? 390), 0)
    topicId = validIds.join(',')
  }

  try {
    const discount = await getMockDiscount(supabase, user.id, topicId?.split(',') ?? [], typeof code === 'string' ? code : '')
    amountThb -= discount.discount
    if (topicId?.split(',').includes('hunter-exam-quest') && Number(expectedAmount) !== amountThb) return NextResponse.json({ error: 'ยอดชำระเปลี่ยนแปลง กรุณารีเฟรชหน้าและตรวจยอดก่อนโอนอีกครั้ง' }, { status: 409 })
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'ตรวจสอบส่วนลดไม่สำเร็จ' }, { status: 400 })
  }

  if (!slip.type.startsWith('image/') || slip.size === 0 || slip.size > 3_500_000) {
    return NextResponse.json({ error: 'กรุณาเลือกรูปสลิปขนาดไม่เกิน 3.5 MB' }, { status: 400 })
  }

  // Storage object keys must not depend on a device-generated or Thai filename.
  const path = `${user.id}/${crypto.randomUUID()}`
  const { error: uploadError } = await supabase.storage
    .from('payment-slips')
    .upload(path, slip, { contentType: slip.type })
  if (uploadError) {
    console.error('Bank transfer slip upload failed', { message: uploadError.message })
    return NextResponse.json({ error: 'อัปโหลดสลิปไม่สำเร็จ กรุณาลองอีกครั้ง หรือติดต่อผู้สอนทาง Instagram' }, { status: 500 })
  }

  const { error: insertError } = await supabase.from('bank_transfer_requests').insert({
    user_id: user.id,
    user_email: user.email,
    topic_id: topicId,
    bundle_id: bundleId,
    amount_thb: amountThb,
    slip_url: path,
    status: 'pending',
  })
  if (insertError) {
    console.error('Bank transfer request insert failed', { message: insertError.message })
    return NextResponse.json({ error: 'บันทึกคำขอไม่สำเร็จ กรุณาลองอีกครั้ง หรือติดต่อผู้สอนทาง Instagram' }, { status: 500 })
  }

  const courseName = bundleId ? BUNDLES[bundleId]?.name ?? bundleId : topicId?.split(',').map((topic) => COURSES[topic]?.name ?? topic).join(', ') ?? '-'
  await notifyNewBankTransfer({ amountThb, courseName, email: user.email })

  return NextResponse.json({ ok: true })
}
