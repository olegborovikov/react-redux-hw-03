import type { Ticket } from '@/shared/types/ticket'

export type { SortType } from '@/shared/types/ticket'

export function sortTickets(
  list: Ticket[],
  by: 'cheapest' | 'fastest' | 'optimal'
): Ticket[] {
  const arr = list.slice()
  if (by === 'cheapest') return arr.sort((a, b) => a.price - b.price)
  if (by === 'fastest') return arr.sort((a, b) => a.duration - b.duration)

  const prices = arr.map((t) => t.price)
  const durs = arr.map((t) => t.duration)

  const minP = Math.min(...prices)
  const maxP = Math.max(...prices)
  const minD = Math.min(...durs)
  const maxD = Math.max(...durs)

  const pd = Math.max(1, maxP - minP)
  const dd = Math.max(1, maxD - minD)

  return arr.sort((a, b) => {
    const aScore =
      0.6 * ((a.price - minP) / pd) + 0.4 * ((a.duration - minD) / dd)
    const bScore =
      0.6 * ((b.price - minP) / pd) + 0.4 * ((b.duration - minD) / dd)
    return aScore - bScore
  })
}
