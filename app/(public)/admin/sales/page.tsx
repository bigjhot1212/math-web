import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { COURSES, BUNDLES } from '@/content/course-videos'
import { isSalesOwner } from '@/lib/sales-access'

export const dynamic = 'force-dynamic'

type Transfer = { id: string; user_email: string | null; topic_id: string | null; bundle_id: string | null; amount_thb: number; confirmed_at: string | null }
type Purchase = { id: string; user_id: string; topic_id: string; price_thb: number | null; purchased_at: string | null }
type Entry = { id: string; date: string; amount: number; customer: string; course: string; method: string }
const dateKey = (value: string) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(value))
const money = (value: number) => new Intl.NumberFormat('th-TH', { style: 'currency', currency: 'THB', maximumFractionDigits: 2 }).format(value)
const dayLabel = (value: string) => new Date(`${value}T12:00:00+07:00`).toLocaleDateString('th-TH', { timeZone: 'Asia/Bangkok', day: 'numeric', month: 'long', year: 'numeric' })

export default async function SalesPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user || !user.email_confirmed_at || !isSalesOwner(user.email)) redirect('/')
  const admin = createAdminClient()
  // Supabase limits each response; read every page so totals do not silently stop at 1,000 rows.
  const transfers: Transfer[] = []
  const purchases: Purchase[] = []
  let failed = false
  for (let offset = 0; ; offset += 1000) {
    const result = await admin.from('bank_transfer_requests').select('id,user_email,topic_id,bundle_id,amount_thb,confirmed_at').eq('status', 'confirmed').order('id').range(offset, offset + 999)
    if (result.error) { failed = true; break }
    transfers.push(...(result.data ?? []) as Transfer[])
    if ((result.data?.length ?? 0) < 1000) break
  }
  for (let offset = 0; ; offset += 1000) {
    const result = await admin.from('topic_purchases').select('id,user_id,topic_id,price_thb,purchased_at').eq('payment_method', 'stripe').order('id').range(offset, offset + 999)
    if (result.error) { failed = true; break }
    purchases.push(...(result.data ?? []) as Purchase[])
    if ((result.data?.length ?? 0) < 1000) break
  }
  const entries: Entry[] = [
    ...transfers.filter(row => row.confirmed_at && Number.isFinite(Number(row.amount_thb))).map(row => ({ id: `bank-${row.id}`, date: row.confirmed_at!, amount: Number(row.amount_thb), customer: row.user_email || 'ไม่ระบุอีเมล', course: row.bundle_id ? (BUNDLES[row.bundle_id]?.name ?? row.bundle_id) : (row.topic_id?.split(',').map(id => COURSES[id]?.name ?? id).join(', ') || 'ไม่ระบุคอร์ส'), method: 'โอนเงิน · ยืนยันแล้ว' })),
    ...purchases.filter(row => row.purchased_at && row.price_thb !== null && Number.isFinite(Number(row.price_thb))).map(row => ({ id: `stripe-${row.id}`, date: row.purchased_at!, amount: Number(row.price_thb), customer: 'บัญชีผู้ซื้อในระบบ', course: COURSES[row.topic_id]?.name ?? row.topic_id, method: 'Stripe · รายคอร์ส' })),
  ].sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
  const grouped = new Map<string, Entry[]>()
  for (const entry of entries) { const day = dateKey(entry.date); grouped.set(day, [...(grouped.get(day) ?? []), entry]) }
  const total = entries.reduce((sum, entry) => sum + entry.amount, 0)
  const today = dateKey(new Date().toISOString())
  const todayTotal = (grouped.get(today) ?? []).reduce((sum, entry) => sum + entry.amount, 0)

  return <main className="min-h-screen bg-background px-5 py-8 sm:px-8 md:py-10"><div className="mx-auto max-w-5xl">
    <header className="flex flex-wrap items-end justify-between gap-4"><div><h1 className="font-heading text-3xl font-semibold text-foreground">ประวัติการซื้อ</h1><p className="mt-2 text-sm leading-6 text-muted-foreground">ยอดขายรายวันตามเวลาประเทศไทย · เฉพาะบัญชีที่ได้รับสิทธิ์</p></div><Link href="/admin/students" className="inline-flex min-h-11 items-center rounded-lg border border-border px-4 text-sm font-medium hover:bg-accent">ข้อมูลนักเรียน</Link></header>
    <p className="mt-6 rounded-lg border border-border bg-muted/40 p-4 text-sm leading-6 text-muted-foreground">ยอดโอนใช้วันที่ยืนยันสลิปและจำนวนเงินที่บันทึก ส่วน Stripe ใช้วันที่เปิดสิทธิ์และราคาที่บันทึกรายคอร์ส ซึ่งอาจคลาดเคลื่อนเมื่อซื้อเป็นชุด ยังไม่หักค่าธรรมเนียมหรือเงินคืน จึงควรตรวจสอบกับธนาคารและ Stripe อีกครั้ง</p>
    {failed ? <div role="alert" className="mt-6 rounded-lg border border-red-300 p-5 text-sm text-red-700">โหลดข้อมูลไม่สำเร็จ กรุณาลองใหม่อีกครั้ง</div> : <>
    <section aria-label="สรุปยอดขาย" className="my-7 grid gap-5 border-y border-border py-5 sm:grid-cols-2"><div><p className="text-sm text-muted-foreground">ยอดที่บันทึกวันนี้</p><p className="mt-1 text-2xl font-semibold tabular-nums">{money(todayTotal)}</p></div><div><p className="text-sm text-muted-foreground">ยอดที่บันทึกทั้งหมด</p><p className="mt-1 text-2xl font-semibold tabular-nums">{money(total)}</p></div></section>
    {grouped.size === 0 ? <p className="rounded-lg border border-dashed border-border p-8 text-center text-muted-foreground">ยังไม่มีรายการชำระเงินที่บันทึกไว้</p> : <div className="space-y-5">{[...grouped].map(([day, rows]) => <section key={day} className="overflow-hidden rounded-xl border border-border bg-card"><div className="flex flex-wrap items-center justify-between gap-2 bg-muted/40 px-5 py-4"><div><h2 className="font-semibold">{dayLabel(day)}</h2><p className="mt-1 text-xs text-muted-foreground">{rows.length} รายการที่บันทึก</p></div><p className="font-semibold tabular-nums">{money(rows.reduce((sum, row) => sum + row.amount, 0))}</p></div><ul className="divide-y divide-border">{rows.map(row => <li key={row.id} className="flex flex-wrap items-start justify-between gap-3 px-5 py-4 text-sm"><div className="min-w-0"><p className="font-medium">{row.course}</p><p className="mt-1 break-all text-muted-foreground">{row.customer} · {row.method}</p><p className="mt-1 text-xs text-muted-foreground">{new Date(row.date).toLocaleTimeString('th-TH', { timeZone: 'Asia/Bangkok', hour: '2-digit', minute: '2-digit' })} น.</p></div><p className="font-semibold tabular-nums">{money(row.amount)}</p></li>)}</ul></section>)}</div>}</>}
  </div></main>
}
