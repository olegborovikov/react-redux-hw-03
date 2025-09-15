import { useState } from 'react'
import StopsFilter from './Stops/StopsFilter'
import CompaniesFilter from './CompaniesFilter'
import type { StopCount, CompanySlug } from '@/shared/types/ticket'
import styles from './Filters.module.css'

import arrowUp from '@/assets/svg/arrow-up.svg'
import arrowDown from '@/assets/svg/arrow-dow.svg'

type Props = {
  stops: StopCount[]
  onChangeStops: (next: StopCount[]) => void
  companies: CompanySlug[]
  onChangeCompanies: (next: CompanySlug[]) => void
}

export default function FiltersPanel({
  stops,
  onChangeStops,
  companies,
  onChangeCompanies,
}: Props) {
  const [open, setOpen] = useState(false)

  const toggleStop = (n: StopCount) =>
    onChangeStops(
      stops.includes(n) ? stops.filter((x) => x !== n) : [...stops, n]
    )

  const toggleCompany = (c: CompanySlug) =>
    onChangeCompanies(
      companies.includes(c)
        ? companies.filter((x) => x !== c)
        : [...companies, c]
    )

  return (
    <>
      <section className={`${styles.panel} ${styles.filters__mobile}`}>
        <div className={styles.header} onClick={() => setOpen(!open)}>
          <span className={styles.span__titl}>
            Любая авиакомпания, любое кол-во пересадок
          </span>
          <button className={styles.toggle}>
            <span>{open ? 'Закрыть настройки' : 'Открыть настройки'}</span>
            <img src={open ? arrowUp : arrowDown} alt="toggle" />
          </button>
        </div>

        {open && (
          <div className={styles.content}>
            <CompaniesFilter selected={companies} onToggle={toggleCompany} />
            <StopsFilter selected={stops} onToggle={toggleStop} />
          </div>
        )}
      </section>
      <section className={styles.filters__desktop}>
        <aside className={styles.filters__panel}>
          <StopsFilter selected={stops} onToggle={toggleStop} />
          <CompaniesFilter selected={companies} onToggle={toggleCompany} />
        </aside>
      </section>
    </>
  )
}
