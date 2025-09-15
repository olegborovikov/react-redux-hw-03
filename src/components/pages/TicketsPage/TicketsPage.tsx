import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from '@/app/store'

import Header from '@/components/Header/Header'
import FiltersPanel from '@/components/Filters/FiltersPanel'
import Tabs from '@/components/Tabs/Tabs'
import TicketsList from '@/widgets/TicketsList/TicketsList'
import LoadMoreButton from '@/widgets/TicketsList/LoadMoreButton/LoadMoreButton'

import {
  fetchTickets,
  showMore,
  resetVisible,
} from '@/feature/tickets/ticketsSlice'
import { makeSelectProcessed } from '@/feature/tickets/selectors'
import { type SortType } from '@/shared/sort'
import { type StopCount, type CompanySlug } from '@/shared/types/ticket'

export default function TicketsPage() {
  const dispatch = useDispatch<AppDispatch>()
  const loading = useSelector((s: RootState) => s.tickets.loading)
  const error = useSelector((s: RootState) => s.tickets.error)
  const visibleCount = useSelector((s: RootState) => s.tickets.visibleCount)

  const [sort, setSort] = useState<SortType>('cheapest')
  const [stops, setStops] = useState<StopCount[]>([])
  const [companies, setCompanies] = useState<CompanySlug[]>([])

  useEffect(() => {
    dispatch(fetchTickets())
    return () => {
      dispatch(resetVisible())
    }
  }, [dispatch])

  const selectProcessed = useMemo(
    () => makeSelectProcessed(sort, companies, stops),
    [sort, companies, stops]
  )

  const processed = useSelector(selectProcessed)
  const sliced = processed.slice(0, visibleCount)

  return (
    <div className="container">
      <Header />
      <div>
        <Tabs value={sort} onChange={setSort} />

        <section className="content">
          <FiltersPanel
            stops={stops}
            onChangeStops={setStops}
            companies={companies}
            onChangeCompanies={setCompanies}
          />

          <div className="cat">
            {loading && <p>Загружаем билеты...</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {!loading && !error && <TicketsList tickets={sliced} />}
            {visibleCount < processed.length && (
              <LoadMoreButton onClick={() => dispatch(showMore())} />
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
