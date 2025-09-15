import { createSelector } from '@reduxjs/toolkit'
import type { RootState } from '@/app/store'
import { sortTickets } from '@/shared/sort'
import { filterTicketsByCompanies, filterTicketsByStops } from '@/shared/filter'
import type { SortType, CompanySlug, StopCount } from '@/shared/types/ticket'
import { ticketsSelectors } from '@/feature/tickets/ticketsSlice'

const selectAllTickets = (s: RootState) => ticketsSelectors.selectAll(s)

export function makeSelectProcessed(
  sort: SortType,
  companies: CompanySlug[],
  stops: StopCount[]
) {
  return createSelector([selectAllTickets], (tickets) => {
    let list = tickets
    list = filterTicketsByCompanies(list, companies)
    list = filterTicketsByStops(list, stops)
    return sortTickets(list, sort)
  })
}
