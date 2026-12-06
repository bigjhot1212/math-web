import 'server-only'

const SALES_OWNER_EMAIL = 'bigjhot1212@gmail.com'

export function isSalesOwner(email?: string | null) {
  return email?.trim().toLowerCase() === SALES_OWNER_EMAIL
}
