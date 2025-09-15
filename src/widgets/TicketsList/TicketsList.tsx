import type { Ticket } from '@/shared/types/ticket'
import TicketCard from '@/widgets/TicketCard/TicketCard'
import styles from './TicketsList.module.css'

type Props = {
  tickets: Ticket[]
}

export default function TicketsList({ tickets }: Props) {
  return (
    <div className={styles.list}>
      {tickets.map((t) => (
        <TicketCard key={t.id} ticket={t} />
      ))}
    </div>
  )
}
