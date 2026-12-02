import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getMockDiscount } from '@/lib/mock-discount-server'

export async function POST(request: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'กรุณาเข้าสู่ระบบก่อน' }, { status: 401 })
  const body = await request.json().catch(() => null)
  if (!body || typeof body.id !== 'string' || typeof body.code !== 'string' || body.code.length > 64 || (body.type !== 'topic' && body.type !== 'cart')) return NextResponse.json({ error: 'ข้อมูลไม่ถูกต้อง' }, { status: 400 })
  try {
    return NextResponse.json(await getMockDiscount(supabase, user.id, body.id.split(','), body.code))
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'ตรวจสอบส่วนลดไม่สำเร็จ' }, { status: 400 })
  }
}
