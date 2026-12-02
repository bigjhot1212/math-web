import Link from 'next/link'
import { ArrowRight, Clock3 } from 'lucide-react'
import MockCourseCountdown from './mock-course-countdown'

export default function MockCourseBanner() {
  return <section aria-label="คอร์สข้อสอบจำลองกำลังจะมา" className="bg-[#123f34] px-5 py-8 text-[#fff6df] sm:px-8 lg:px-14">
    <div className="mx-auto flex max-w-[1168px] flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
      <div className="max-w-2xl">
        <h2 className="font-heading text-2xl font-semibold leading-tight sm:text-3xl">Hunter Exam Quest <span className="text-[#ffda83]">ภารกิจพิชิตข้อสอบ</span></h2>
        <p className="mt-2 text-sm leading-6 text-[#e2f0e8] sm:text-base">Mock คณิต 1 รวม 6 ชุด พร้อมเฉลย PDF และวิดีโอ · ข้อสอบรวมบทอีก 15 ชุด · 500 บาท</p>
        <p className="mt-1 text-sm leading-6 text-[#e2f0e8]">ข้อสอบ Mock ทยอยลงวันละ 1 ชุด · คลิปเฉลยเริ่มทยอยลงหลังปล่อย Mock หลักครบ 5 ชุด</p>
        <p className="mt-1 text-sm font-semibold text-[#ffda83]">นักเรียนที่มีสิทธิ์คอร์สตะลุยโจทย์ ซื้อในราคา 350 บาท</p>
        <p className="mt-2 flex items-center gap-2 text-sm text-[#ffda83]"><Clock3 className="size-4" aria-hidden="true" /> เปิดขาย 2 ธันวาคม 2569 เวลา 23:58 น. (เวลาไทย)</p>
      </div>
      <div className="flex flex-col items-start gap-4">
        <MockCourseCountdown />
        <Link href="/pricing#hunter-exam-quest" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#ffda83] px-5 py-3 text-sm font-bold text-[#183b2f] hover:bg-[#ffe9ad] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">ดูรายละเอียดคอร์ส <ArrowRight className="size-4" aria-hidden="true" /></Link>
      </div>
    </div>
  </section>
}
