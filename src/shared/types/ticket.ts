export type CompanySlug = 'pobeda' | 'redwings' | 's7'

export type StopCount = 0 | 1 | 2 | 3

export type SortType = 'cheapest' | 'fastest' | 'optimal'

export interface TicketTime {
  startTime: string
  endTime: string
}

export interface Ticket {
  id: number
  from: string
  to: string
  company: CompanySlug
  price: number
  currency: 'RUB'
  time: TicketTime
  duration: number
  date: string
  connectionAmount: StopCount | null
}
