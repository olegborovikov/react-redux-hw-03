import type { TicketTime } from '../../../shared/types/ticket'
import styles from './Route.module.css'

export default function Route({
  from,
  to,
  time,
}: {
  from: string
  to: string
  time: TicketTime
}) {
  return (
    <div className={styles.route}>
      <div className={styles.codes}>
        {from} – {to}
      </div>
      <div className={styles.times}>
        {time.startTime} – {time.endTime}
      </div>
    </div>
  )
}
