import type { Ticket, CompanySlug, StopCount } from '@/shared/types/ticket'
export type { CompanySlug, StopCount } from '@/shared/types/ticket'
export function filterTicketsByCompanies(
  list: Ticket[],
  companies: CompanySlug[]
) {
  if (!companies.length) return list
  return list.filter((t) => companies.includes(t.company))
}

export function filterTicketsByStops(list: Ticket[], stops: StopCount[]) {
  if (!stops.length) return list
  return list.filter((t) => {
    const n = t.connectionAmount
    return n !== null && stops.includes(n as StopCount)
  })
}
