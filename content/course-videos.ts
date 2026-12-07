export type CourseStatus = 'available' | 'coming_soon'
export type CourseZone = 'special' | 'm4' | 'm5' | 'm6'

export interface CurriculumSection {
  title?: string
  items: string[]
}

export interface CourseConfig {
  name: string
  nameEn: string
  desc: string
  status: CourseStatus
  zone: CourseZone
  classroomId?: string
  videoId?: string   // YouTube video ID (optional)
  price?: number      // fixed price in THB; omit to use the standard 390/340 topic pricing
  curriculum?: CurriculumSection[]
}

export const ZONE_LABELS: Record<CourseZone, string> = {
  special: 'คอร์สพิเศษ',
  m4: 'ม.4',
  m5: 'ม.5',
  m6: 'ม.6',
}

export interface BundleConfig {
  name: string
  topicIds: string[]
  price: number       // fixed bundle price in THB
  regularTotal: number // sum of individual prices, for showing the strikethrough
  zone: CourseZone
}

export const BUNDLES: Record<string, BundleConfig> = {
  'm6-bundle': {
    name: 'ครบชุด ม.6 (3 บท)',
    topicIds: ['sequences-series', 'calculus', 'statistics-distributions'],
    price: 1090,
    regularTotal: 1170,
    zone: 'm6',
  },
}

export const COURSES: Record<string, CourseConfig> = {
  'hunter-exam-quest': {
    name: 'Hunter Exam Quest — ภารกิจพิชิตข้อสอบ',
    nameEn: 'Hunter Exam Quest',
    desc: 'Mock คณิต 1 ทั้งหมด 6 ชุด พร้อมเฉลย PDF และวิดีโอ เปิดต้นเดือนธันวาคม',
    status: 'coming_soon',
    zone: 'special',
    classroomId: 'ODkzOTIyMTUwOTc3',
    price: 500,
    curriculum: [
      {
        title: 'Mock คณิต 1 รวม 6 ชุด',
        items: [
          'Mock หลัก 5 ชุด ยากกว่า A-Level เล็กน้อย ออกแบบให้ทำได้ในเวลาจริง',
          'ฝึกสังเกตจุดหลอกทั้งในโจทย์และตัวเลือก',
          'Mock วัดพื้นฐาน 1 ชุด สำหรับเช็กความเข้าใจแต่ละบท',
          'เฉลยครบทุกชุด ทั้งไฟล์ PDF และวิดีโออธิบาย',
          'ข้อสอบ Mock ทยอยลงวันละ 1 ชุด คลิปเฉลยเริ่มทยอยลงหลังปล่อย Mock หลักครบ 5 ชุด',
        ],
      },
      {
        title: 'ข้อสอบรวมบทเพิ่มเติม',
        items: [
          'ข้อสอบรวมบท 15 ชุด ชุดละ 30 ข้อ รวม 450 ข้อ',
          'เลือกทำแยกเป็นชุดและจับเวลาได้',
        ],
      },
    ],
  },
  'foundation-high-school': {
    name: 'ปรับพื้นฐานสำหรับเรียนม.ปลาย',
    nameEn: 'High School Foundation',
    desc: 'ทบทวนพื้นฐานคณิตศาสตร์ ม.ต้น เตรียมพร้อมก่อนเรียนคณิตศาสตร์ ม.ปลาย',
    status: 'available',
    zone: 'special',
    classroomId: 'ODU0ODA2OTA5ODQx',
    price: 490,
    curriculum: [
      {
        title: 'PART 0 — ฐานราก',
        items: ['จำนวนและการดำเนินการ', 'เศษส่วนเร่งรัด'],
      },
      {
        title: 'PART 1 — ระบบการดำเนินการ',
        items: [
          'กฎเลขยกกำลัง 7 ข้อ',
          'เลขชี้กำลังเป็นศูนย์และลบ',
          'เลขชี้กำลังเป็นเศษส่วนและรากที่ n',
          'การทำรากให้อยู่ในรูปอย่างง่าย',
          'ค่าสัมบูรณ์',
        ],
      },
      {
        title: 'PART 2 — พีชคณิต',
        items: [
          'นิพจน์พีชคณิต — บวกลบและจัดหมู่',
          'การคูณนิพจน์และกฎการกระจาย',
          'รูปแบบพิเศษ',
          'การแยกตัวประกอบ',
          'การแก้สมการเชิงเส้น',
          'การแก้สมการกำลังสอง 3 วิธี',
          'ระบบสมการสองตัวแปร',
          'เศษส่วนพีชคณิต',
          'อสมการและ Sign Chart',
          'ทฤษฎีตัวประกอบและทฤษฎีเศษเหลือ',
        ],
      },
    ],
  },

  'a-level-math-1-intensive': {
    name: 'ตะลุยโจทย์ A-Level Math 1',
    nameEn: 'A-Level Math 1 Intensive Practice',
    desc: 'ตะลุยโจทย์จริง 15 ปีย้อนหลัง พร้อมเทคนิคอ่าน Keyword และจุดหลอกข้อสอบ',
    status: 'available',
    zone: 'special',
    classroomId: 'ODc1NjI4NDU5MTg1',
    price: 1490,
    curriculum: [
      {
        title: 'ตะลุยโจทย์จริง 15 ปีย้อนหลัง',
        items: [
          'ตะลุยข้อสอบ A-Level คณิตศาสตร์ 1 ย้อนหลัง พ.ศ. 2555–2569',
          'สอนแล้ว 12 ชุด รวมประมาณ 37–39 ชั่วโมง พร้อมเฉลยและแนวคิด',
          'อีก 3 ชุด รวมประมาณ 9 ชั่วโมง จะเปิดให้เรียนช่วงประมาณ 1 เดือนครึ่งก่อนสอบ',
          'ฝึกมองว่าโจทย์แต่ละข้อดึงเนื้อหาส่วนไหนมาใช้',
          'จับจุดหลอกและรูปแบบที่ข้อสอบชอบออกซ้ำ',
        ],
      },
      {
        title: 'คิดเป็น ทำโจทย์เองได้',
        items: [
          'เทคนิคเริ่มคิดเมื่ออ่านโจทย์แล้วไม่รู้จะเริ่มจากตรงไหน',
          'อ่าน Keyword สำคัญที่พาไปสู่คำตอบ',
          'วางวิธีทำให้เร็วขึ้นและลดการโดนข้อสอบหลอก',
        ],
      },
      {
        title: 'ของแถมในคอร์ส',
        items: [
          'ชุดโจทย์ PAT1 แยกบท สำหรับฝึกเพิ่มทีละเรื่อง',
          'สรุปเนื้อหาครบทุกบท พร้อมวิธีเลือกใช้สูตรกับโจทย์จริง',
          'ระยะเวลาเรียนเป็นไปตามวันที่เปิดสิทธิ์ โดยผู้ซื้อเดิมก่อน 15 พ.ย. 2569 ยังมีสิทธิ์ไม่มีกำหนดหมดอายุ',
        ],
      },
    ],
  },

  'set':                      { name: 'เซต',                             nameEn: 'Set Theory',              desc: 'สหภาพ ทางตัด ส่วนเติมเต็ม และการดำเนินการบนเซต',              status: 'coming_soon', zone: 'm4' },
  'logic':                    { name: 'ตรรกศาสตร์',                      nameEn: 'Logic',                   desc: 'ประพจน์ ตัวเชื่อม ตารางค่าความจริง และการอ้างเหตุผล',          status: 'coming_soon', zone: 'm4' },
  'real-numbers':             { name: 'จำนวนจริง',                       nameEn: 'Real Numbers',            desc: 'สมบัติของจำนวนจริง ค่าสัมบูรณ์ และอสมการ',                    status: 'coming_soon', zone: 'm4' },
  'relations-functions':      { name: 'ความสัมพันธ์และฟังก์ชัน',         nameEn: 'Relations & Functions',   desc: 'โดเมน เรนจ์ ฟังก์ชันผกผัน และฟังก์ชันประกอบ',                 status: 'coming_soon', zone: 'm4' },
  'exponential-logarithm':    { name: 'เอกซ์โพเนนเชียลและลอการิทึม',    nameEn: 'Exponential & Logarithm', desc: 'กราฟ สมการ และอสมการเอกซ์โพเนนเชียลและลอการิทึม',             status: 'coming_soon', zone: 'm4' },
  'analytic-geometry-conics': { name: 'เรขาคณิตวิเคราะห์และภาคตัดกรวย', nameEn: 'Analytic Geometry',       desc: 'วงกลม วงรี พาราโบลา และไฮเพอร์โบลา',                          status: 'coming_soon', zone: 'm4' },

  'trigonometry':             { name: 'ตรีโกณมิติ',                      nameEn: 'Trigonometry',            desc: 'ฟังก์ชันตรีโกณมิติ เอกลักษณ์ สูตรผลบวกและผลต่าง',             status: 'available', zone: 'm5', classroomId: 'ODcxMzk5NjM0MDYy' },
  'matrix':                   { name: 'เมทริกซ์',                        nameEn: 'Matrix',                  desc: 'การดำเนินการเมทริกซ์ ดีเทอร์มิแนนต์ และเมทริกซ์ผกผัน',        status: 'coming_soon', zone: 'm5' },
  'vector':                   { name: 'เวกเตอร์',                        nameEn: 'Vector',                  desc: 'ผลคูณดอต ผลคูณไขว้ และการประยุกต์ใช้เวกเตอร์',               status: 'coming_soon', zone: 'm5' },
  'complex-numbers':          { name: 'จำนวนเชิงซ้อน',                   nameEn: 'Complex Numbers',         desc: 'รูปแบบ a+bi การดำเนินการ และรูปแบบเชิงขั้ว',                  status: 'coming_soon', zone: 'm5' },
  'counting-probability':     { name: 'หลักการนับและความน่าจะเป็น',       nameEn: 'Counting & Probability',  desc: 'การเรียงสับเปลี่ยน การจัดหมู่ และความน่าจะเป็นเบื้องต้น',     status: 'coming_soon', zone: 'm5' },

  'sequences-series': {
    name: 'ลำดับและอนุกรม',
    nameEn: 'Sequences & Series',
    desc: 'ลำดับเลขคณิต เลขาคณิต อนุกรม และการประยุกต์',
    status: 'available',
    zone: 'm6',
    classroomId: 'ODY0MjE2NjIwMTQ1',
    curriculum: [
      {
        items: [
          'ลำดับทั่วไป',
          'ลำดับเลขคณิต',
          'ลำดับเรขาคณิต',
          'ลำดับเวียนเกิด',
          'ลิมิตของลำดับ',
          'อนุกรมและสัญลักษณ์ซิกม่า (Σ)',
          'อนุกรมเลขคณิต',
          'อนุกรมเรขาคณิต',
          'อนุกรมอนันต์',
          'อนุกรมเทเลสโคปิก',
          'อนุกรมเรขาคณิตดัดแปลง',
          'ดอกเบี้ยทบต้นและการออมเงิน',
          'เงินผ่อนและค่างวด',
        ],
      },
    ],
  },

  'calculus': {
    name: 'แคลคูลัสเบื้องต้น',
    nameEn: 'Calculus',
    desc: 'ลิมิต อนุพันธ์ และปริพันธ์เบื้องต้น',
    status: 'available',
    zone: 'm6',
    classroomId: 'ODQ4NjEwNjA0NDU0',
    curriculum: [
      {
        items: [
          'ลิมิตของฟังก์ชัน',
          'ลิมิตซ้าย–ขวา',
          'ความต่อเนื่อง',
          'อนุพันธ์',
          'Chain Rule (กฎลูกโซ่)',
          'ความชันและเส้นสัมผัส',
          'ฟังก์ชันเพิ่ม-ลด และค่าสูงสุด-ต่ำสุดสัมพัทธ์',
          'ปฏิยานุพันธ์และการอินทิเกรต',
          'อินทิเกรตจำกัดเขต',
          'พื้นที่ที่ปิดล้อมด้วยเส้นโค้ง',
          'อัตราการเปลี่ยนแปลงเฉลี่ยและขณะใดขณะหนึ่ง',
        ],
      },
    ],
  },

  'statistics-distributions': {
    name: 'สถิติและตัวแปรสุ่ม',
    nameEn: 'Statistics',
    desc: 'การแจกแจงความน่าจะเป็น ค่าเฉลี่ย และส่วนเบี่ยงเบนมาตรฐาน',
    status: 'available',
    zone: 'm6',
    classroomId: 'ODY4ODkzMzcxMzAw',
    curriculum: [
      {
        items: [
          'ข้อมูลเบื้องต้น',
          'ค่ากลางของข้อมูล',
          'การวัดตำแหน่งข้อมูล',
          'การวัดการกระจายสัมบูรณ์',
          'การวัดการกระจายสัมพัทธ์',
          'คะแนนมาตรฐาน',
          'การแจกแจงปกติ',
          'แผนภาพกล่อง (Boxplot)',
          'ตัวแปรสุ่มและค่าคาดหมาย',
          'การแจกแจงทวินาม',
        ],
      },
    ],
  },
}

export const MOCK_COURSE_OPENS_AT = Date.parse('2026-12-02T23:58:00+07:00')

export function isCourseAvailable(id: string, now = Date.now()): boolean {
  const course = COURSES[id]
  return !!course && (course.status === 'available' || (id === 'hunter-exam-quest' && now >= MOCK_COURSE_OPENS_AT))
}
