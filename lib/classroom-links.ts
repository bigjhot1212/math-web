import 'server-only'

const CLASSROOM_JOIN_CODES: Record<string, string> = {
  'foundation-high-school': 'qdr4pulu',
  'a-level-math-1-intensive': 'ivyw5npe',
  'sequences-series': 'bvlnqxkk',
  'calculus': 'zs2mqktf',
  'statistics-distributions': 'qyxhljqq',
}

export function getClassroomJoinCode(topicId: string) {
  if (topicId === 'hunter-exam-quest') return process.env.MOCK_CLASSROOM_JOIN_CODE?.trim() || null
  if (topicId === 'trigonometry') return process.env.TRIGONOMETRY_CLASSROOM_JOIN_CODE?.trim() || null
  return CLASSROOM_JOIN_CODES[topicId] ?? null
}

export function getClassroomUrl(topicId: string, classroomId?: string) {
  if (!classroomId) return null
  const url = new URL(`https://classroom.google.com/c/${classroomId}`)
  const joinCode = getClassroomJoinCode(topicId)
  if (joinCode) url.searchParams.set('cjc', joinCode)
  return url.toString()
}
