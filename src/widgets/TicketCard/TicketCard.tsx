import type { Ticket } from '@/shared/types/ticket'
import styles from './TicketCard.module.css'
import Price from './Price/Price'
import Route from './Route/Route'
import Duration from './Duration/Duration'
import Transfers from './Transfers/Transfers'
import CompanyLogo from './CompanyLogo/CompanyLogo'

type Props = {
  ticket: Ticket
}

export default function TicketCard({ ticket }: Props) {
  const { price, company, from, to, time, duration, connectionAmount } = ticket

  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <Price value={price} />
        <CompanyLogo company={company} />
      </div>

      <div className={styles.bottom}>
        <Route from={from} to={to} time={time} />
        <Duration minutes={duration} />
        <Transfers amount={connectionAmount ?? 0} />
      </div>
    </article>
  )
}
