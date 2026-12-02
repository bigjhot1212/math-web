'use client'

import { useEffect, useState } from 'react'
import { MOCK_COURSE_OPENS_AT } from '@/content/course-videos'

const OPENS_AT = MOCK_COURSE_OPENS_AT

export default function MockCourseCountdown() {
  const [remaining, setRemaining] = useState<number | null>(null)
  useEffect(() => {
    const update = () => setRemaining(Math.max(0, Math.ceil((OPENS_AT - Date.now()) / 1000)))
    update()
    const timer = window.setInterval(update, 1000)
    return () => window.clearInterval(timer)
  }, [])

  if (remaining === null) return <p className="text-sm">เปิดขาย 2 ธันวาคม 2569 เวลา 23:58 น.</p>
  if (remaining === 0) return <p className="text-sm font-semibold">ถึงวันเปิดคอร์สแล้ว · ติดตามการเปิดขายได้ที่หน้าคอร์ส</p>
  const units = [
    ['วัน', Math.floor(remaining / 86400)],
    ['ชั่วโมง', Math.floor(remaining % 86400 / 3600)],
    ['นาที', Math.floor(remaining % 3600 / 60)],
    ['วินาที', remaining % 60],
  ] as const
  return <div aria-label="เวลาที่เหลือก่อนเปิดขาย 2 ธันวาคม เวลา 23:58 น." className="flex flex-wrap gap-2">
    {units.map(([label, value]) => <div key={label} className="min-w-14 rounded-lg bg-white/10 px-2 py-2 text-center">
      <span className="block font-heading text-2xl font-semibold leading-none tabular-nums sm:text-3xl">{String(value).padStart(2, '0')}</span>
      <span className="mt-1 block text-xs">{label}</span>
    </div>)}
  </div>
}
