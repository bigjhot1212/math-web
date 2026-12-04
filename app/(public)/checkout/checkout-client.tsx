'use client'

import Image from 'next/image'
import { useState } from 'react'
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Download,
  Landmark,
  Loader2,
  LockKeyhole,
  QrCode,
  Upload,
} from 'lucide-react'
import { BANK_TRANSFER_INFO } from '@/lib/payment-config'
import { removeFromCart } from '@/lib/cart'

type Props = {
  type: 'topic' | 'bundle' | 'cart'
  id: string
  name: string
  price: number
  email: string
  includesMock: boolean
  initialDiscount: { discount: number; reason: string | null }
}

const MAX_SLIP_BYTES = 3_500_000

async function prepareSlip(file: File): Promise<File> {
  if (!file.type.startsWith('image/')) throw new Error('กรุณาเลือกไฟล์รูปภาพสลิป')
  if (file.size <= MAX_SLIP_BYTES) return file

  const url = URL.createObjectURL(file)
  try {
    const image = new window.Image()
    image.src = url
    await image.decode()
    const scale = Math.min(1, 2000 / Math.max(image.naturalWidth, image.naturalHeight))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale))
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale))
    const context = canvas.getContext('2d')
    if (!context) throw new Error('Cannot prepare image')
    context.fillStyle = '#fff'
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.drawImage(image, 0, 0, canvas.width, canvas.height)
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85))
    if (!blob || blob.size > MAX_SLIP_BYTES) throw new Error('Cannot resize image')
    return new File([blob], 'slip.jpg', { type: 'image/jpeg' })
  } catch {
    throw new Error('รูปมีขนาดใหญ่เกินไปและลดขนาดอัตโนมัติไม่ได้ กรุณาเลือกภาพไม่เกิน 3.5 MB หรือติดต่อผู้สอนทาง Instagram')
  } finally {
    URL.revokeObjectURL(url)
  }
}

export default function CheckoutClient({ type, id, name, price, email, includesMock, initialDiscount }: Props) {
  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'bank'>('bank')
  const [paymentGuide, setPaymentGuide] = useState<'qr' | 'bank'>('qr')
  const [file, setFile] = useState<File | null>(null)
  const [stripeSubmitting, setStripeSubmitting] = useState(false)
  const [bankSubmitting, setBankSubmitting] = useState(false)
  const [bankSubmitted, setBankSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [code, setCode] = useState('')
  const [appliedCode, setAppliedCode] = useState('')
  const [discount, setDiscount] = useState(initialDiscount)
  const [checkingCode, setCheckingCode] = useState(false)
  const total = price - discount.discount

  async function applyCode() {
    setCheckingCode(true)
    setError(null)
    try {
      const response = await fetch('/api/payment/mock-discount', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type, id, code }) })
      const data = await response.json() as { discount?: number; reason?: string | null; error?: string }
      if (!response.ok || typeof data.discount !== 'number') throw new Error(data.error ?? 'ตรวจสอบโค้ดไม่สำเร็จ')
      setDiscount({ discount: data.discount, reason: data.reason ?? null })
      setAppliedCode(code.trim())
    } catch (err) {
      setError(err instanceof Error ? err.message : 'ตรวจสอบโค้ดไม่สำเร็จ')
    } finally { setCheckingCode(false) }
  }

  function selectPaymentMethod(method: 'stripe' | 'bank') {
    setPaymentMethod(method)
    setError(null)
  }

  function clearCartItems() {
    if (type === 'cart') id.split(',').forEach((topicId) => removeFromCart(topicId))
  }

  async function handleStripeCheckout() {
    if (stripeSubmitting) return
    setStripeSubmitting(true)
    setError(null)

    try {
      const response = await fetch('/api/payment/stripe-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, id, code: appliedCode, expectedAmount: total }),
      })
      const data = await response.json().catch(() => ({})) as { url?: string; error?: string }
      if (!response.ok || !data.url) {
        throw new Error(data.error ?? 'เปิดหน้าชำระเงินไม่สำเร็จ')
      }
      window.location.assign(data.url)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'เชื่อมต่อ Stripe ไม่สำเร็จ กรุณาลองอีกครั้ง')
      setStripeSubmitting(false)
    }
  }

  async function handleSubmitSlip() {
    if (!file) {
      setError('กรุณาแนบสลิปการโอนเงิน')
      return
    }
    if (bankSubmitting) return

    setBankSubmitting(true)
    setError(null)
    try {
      const form = new FormData()
      form.append('type', type)
      form.append('id', id)
      form.append('code', appliedCode)
      form.append('expectedAmount', String(total))
      form.append('slip', await prepareSlip(file))
      const response = await fetch('/api/payment/bank-transfer', { method: 'POST', body: form })
      const data = await response.json().catch(() => ({})) as { error?: string }
      if (!response.ok) throw new Error(data.error ?? 'ส่งสลิปไม่สำเร็จ กรุณาลองอีกครั้ง หรือติดต่อผู้สอนทาง Instagram')
      clearCartItems()
      setBankSubmitted(true)
    } catch (err) {
      setError(err instanceof Error && err.message !== 'Failed to fetch' ? err.message : 'เชื่อมต่อไม่สำเร็จ กรุณาตรวจอินเทอร์เน็ตแล้วลองอีกครั้ง หรือติดต่อผู้สอนทาง Instagram')
    } finally {
      setBankSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen bg-background p-5 sm:p-6 md:p-10">
      <div className="mx-auto max-w-xl">
        <a
          href="/pricing"
          className="mb-6 inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          กลับหน้าคอร์ส
        </a>

        <h1 className="font-heading text-3xl font-bold tracking-[-0.025em] text-foreground">เลือกวิธีชำระเงิน</h1>
        <p className="mt-2 text-base leading-7 text-muted-foreground">
          โอนเงินและแนบสลิปให้ทีมงานตรวจ หรือเลือกชำระผ่านบัตรหรือ PromptPay เพื่อเปิดคอร์สอัตโนมัติ
        </p>
        <p className="mt-3 text-sm leading-6 text-foreground">สิทธิ์ที่เปิดตั้งแต่ 15 พ.ย. 2569 เวลาไทย เรียนบนเว็บได้ 1 ปีนับจากเปิดสิทธิ์ ส่วนสิทธิ์ที่เปิดก่อนหน้านั้นยังไม่มีกำหนดหมดอายุ</p>

        <section aria-label="สรุปคำสั่งซื้อ" className="my-7 rounded-2xl bg-card p-5 shadow-[0_12px_32px_-24px_rgba(15,23,42,0.5)] sm:p-6">
          <dl className="space-y-3">
            <div className="flex min-w-0 items-start justify-between gap-5">
              <dt className="shrink-0 text-sm text-muted-foreground">คอร์ส</dt>
              <dd className="min-w-0 text-right text-sm font-medium leading-6 text-foreground [overflow-wrap:anywhere]">{name}</dd>
            </div>
            <div className="flex min-w-0 items-start justify-between gap-5">
              <dt className="shrink-0 text-sm text-muted-foreground">อีเมล</dt>
              <dd className="min-w-0 text-right text-sm font-medium text-foreground [overflow-wrap:anywhere]">{email}</dd>
            </div>
            {discount.discount > 0 && <div className="flex items-start justify-between gap-5"><dt className="text-sm text-muted-foreground">{discount.reason}</dt><dd className="text-sm font-semibold text-primary">−฿{discount.discount}</dd></div>}
            <div className="flex items-end justify-between gap-5 border-t border-border pt-4">
              <dt className="text-sm text-muted-foreground">ยอดชำระ</dt>
              <dd className="font-heading text-2xl font-bold tabular-nums text-cta">฿{total.toLocaleString('th-TH')}</dd>
            </div>
          </dl>
        </section>

        {includesMock && <section className="mb-6 rounded-2xl bg-card p-5" aria-label="โค้ดส่วนลด">
          <label htmlFor="discount-code" className="text-sm font-semibold text-foreground">มีโค้ดส่วนลด?</label>
          <div className="mt-2 flex gap-2"><input id="discount-code" value={code} onChange={event => setCode(event.target.value)} maxLength={64} autoCapitalize="characters" placeholder="กรอกโค้ด" className="min-w-0 flex-1 rounded-lg border border-border bg-background px-3 py-2 text-foreground" /><button type="button" disabled={checkingCode || stripeSubmitting || bankSubmitting} onClick={applyCode} className="rounded-lg border border-border px-4 py-2 text-sm font-semibold text-primary disabled:opacity-50">{checkingCode ? 'กำลังตรวจ...' : 'ใช้โค้ด'}</button></div>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">ระบบเลือกส่วนลดที่คุ้มที่สุด ไม่ใช้ส่วนลดซ้อนกัน</p>
          {appliedCode && <p className="mt-2 text-xs text-primary">ใช้โค้ด {appliedCode.toUpperCase()} แล้ว</p>}
          {error && <p role="alert" className="mt-2 text-sm text-destructive">{error}</p>}
        </section>}

        <fieldset className="space-y-3">
          <legend className="mb-3 font-heading text-lg font-semibold text-foreground">เลือกช่องทางชำระเงิน</legend>
          <label className={`flex cursor-pointer items-start gap-4 rounded-xl border p-4 transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary ${paymentMethod === 'bank' ? 'border-primary bg-primary/5' : 'border-border bg-card hover:bg-muted'}`}>
            <input type="radio" name="payment-method" value="bank" checked={paymentMethod === 'bank'} onChange={() => selectPaymentMethod('bank')} className="mt-1 h-4 w-4 shrink-0 accent-primary" />
            <Landmark className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <span className="min-w-0 flex-1"><span className="block font-heading text-base font-semibold text-foreground">โอนธนาคาร</span><span className="mt-1 block text-sm leading-6 text-muted-foreground">สแกน QR หรือโอนด้วยเลขบัญชี แล้วแนบสลิป · ทีมงานตรวจภายใน 24 ชั่วโมง</span></span>
          </label>
          <label className={`flex cursor-pointer items-start gap-4 rounded-xl border p-4 transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary ${paymentMethod === 'stripe' ? 'border-primary bg-primary/5' : 'border-border bg-card hover:bg-muted'}`}>
            <input type="radio" name="payment-method" value="stripe" checked={paymentMethod === 'stripe'} onChange={() => selectPaymentMethod('stripe')} className="mt-1 h-4 w-4 shrink-0 accent-primary" />
            <CreditCard className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <span className="min-w-0 flex-1"><span className="block font-heading text-base font-semibold text-foreground">บัตรหรือ PromptPay ผ่าน Stripe</span><span className="mt-1 block text-sm leading-6 text-muted-foreground">เปิดสิทธิ์อัตโนมัติเมื่อ Stripe ยืนยันยอดสำเร็จ</span></span>
          </label>
        </fieldset>

        {error && paymentMethod === 'stripe' && (
          <div role="alert" aria-live="polite" className="mt-5 rounded-xl bg-destructive/10 p-4 text-sm leading-6 text-destructive">
            {error}
          </div>
        )}

        {paymentMethod === 'stripe' ? (
          <section className="mt-5 rounded-2xl bg-card p-5 sm:p-6" aria-labelledby="stripe-heading">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <LockKeyhole className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 id="stripe-heading" className="font-heading text-lg font-semibold text-foreground">ชำระบนหน้าที่ปลอดภัยของ Stripe</h2>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  เลือกบัตรหรือ PromptPay ในหน้าถัดไป ระบบจะเปิดคอร์สเมื่อ Stripe ยืนยันยอดสำเร็จ
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleStripeCheckout}
              disabled={stripeSubmitting || checkingCode}
              className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-cta px-5 text-base font-semibold text-cta-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta disabled:cursor-wait disabled:opacity-60"
            >
              {stripeSubmitting ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : <LockKeyhole className="h-5 w-5" aria-hidden="true" />}
              {stripeSubmitting ? 'กำลังเปิด Stripe…' : `ชำระ ฿${total.toLocaleString('th-TH')}`}
            </button>
            <p className="mt-3 text-center text-xs leading-5 text-muted-foreground">เว็บนี้ไม่เห็นหรือจัดเก็บข้อมูลบัตรของคุณ</p>
          </section>
        ) : bankSubmitted ? (
          <div role="status" aria-live="polite" className="mt-5 rounded-2xl bg-primary/5 p-6 text-center">
            <CheckCircle2 className="mx-auto mb-3 h-9 w-9 text-primary" aria-hidden="true" />
            <p className="font-heading text-lg font-semibold text-foreground">ส่งหลักฐานการโอนแล้ว</p>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">ทีมงานจะตรวจสอบและเปิดคอร์สให้ภายใน 24 ชั่วโมง</p>
          </div>
        ) : (
          <section className="mt-5 overflow-hidden rounded-2xl bg-card" aria-labelledby="bank-heading">
            <h2 id="bank-heading" className="sr-only">ข้อมูลโอนธนาคาร</h2>
            <div className="grid grid-cols-2 gap-1 bg-muted/50 p-1.5" aria-label="เลือกข้อมูลสำหรับโอนเงิน">
              <button
                type="button"
                aria-pressed={paymentGuide === 'qr'}
                onClick={() => setPaymentGuide('qr')}
                className={`flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary ${paymentGuide === 'qr' ? 'bg-card text-primary shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
              >
                <QrCode className="h-4 w-4" aria-hidden="true" />
                สแกน QR
              </button>
              <button
                type="button"
                aria-pressed={paymentGuide === 'bank'}
                onClick={() => setPaymentGuide('bank')}
                className={`flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary ${paymentGuide === 'bank' ? 'bg-card text-primary shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
              >
                <Landmark className="h-4 w-4" aria-hidden="true" />
                เลขบัญชี
              </button>
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              {paymentGuide === 'qr' ? (
                <div className="text-center">
                  <div className="mx-auto max-w-[320px] overflow-hidden rounded-xl bg-white p-2">
                    <Image
                      src="/api/payment/promptpay-qr"
                      alt="QR PromptPay สำหรับโอนเงินเข้าบัญชีและแนบสลิป"
                      width={885}
                      height={1200}
                      sizes="(max-width: 640px) 82vw, 320px"
                      className="h-auto w-full"
                      priority
                      unoptimized
                    />
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">ตรวจชื่อผู้รับและกรอกยอดตามสรุปคำสั่งซื้อก่อนยืนยัน</p>
                  <a
                    href="/api/payment/promptpay-qr?download=1"
                    download="math-hunters-promptpay.png"
                    className="mt-2 inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium text-primary transition-colors hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    บันทึก QR ลงเครื่อง
                  </a>
                </div>
              ) : (
                <div className="rounded-xl bg-muted/60 p-5">
                  <p className="text-sm text-muted-foreground">โอนเงินมาที่บัญชี</p>
                  <p className="mt-3 font-medium text-foreground">{BANK_TRANSFER_INFO.bankName}</p>
                  <p className="mt-1 font-heading text-xl font-semibold tabular-nums text-foreground">{BANK_TRANSFER_INFO.accountNumber}</p>
                  <p className="mt-1 font-medium text-foreground">{BANK_TRANSFER_INFO.accountName}</p>
                </div>
              )}

              <div className="border-t border-border pt-5">
                <p className="mb-3 text-sm font-medium text-foreground">แนบหลักฐานการโอน</p>
                <label className="flex min-h-32 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border p-5 text-center transition-colors hover:border-primary/50 hover:bg-primary/5 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary">
                  <Upload className="h-6 w-6 text-muted-foreground" aria-hidden="true" />
                  <span className="max-w-full text-sm text-muted-foreground [overflow-wrap:anywhere]">
                    {file ? file.name : 'เลือกรูปสลิปจากเครื่อง'}
                  </span>
                  <span className="text-xs text-muted-foreground">รองรับไฟล์รูปภาพ · รูปขนาดใหญ่จะลดขนาดให้อัตโนมัติ</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    aria-label="แนบสลิปการโอนเงิน"
                    onChange={(event) => {
                      setFile(event.target.files?.[0] ?? null)
                      setError(null)
                    }}
                  />
                </label>
              </div>

              {error && <p role="alert" className="rounded-xl bg-destructive/10 p-4 text-sm leading-6 text-destructive">{error}</p>}
              <button
                type="button"
                onClick={handleSubmitSlip}
                disabled={bankSubmitting || checkingCode}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-base font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-wait disabled:opacity-60"
              >
                {bankSubmitting && <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />}
                {bankSubmitting ? 'กำลังส่งหลักฐาน…' : 'ส่งหลักฐานการโอน'}
              </button>
              <p className="text-center text-sm text-muted-foreground">ส่งไม่ได้? <a className="font-medium text-primary underline" href="https://ig.me/m/j.3ra_" target="_blank" rel="noreferrer">ติดต่อผู้สอนทาง Instagram</a></p>
            </div>
          </section>
        )}
      </div>
    </main>
  )
}
