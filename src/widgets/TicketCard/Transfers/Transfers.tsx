import styles from './Transfers.module.css'

const labels = (n: number) =>
  n === 0 ? 'Без пересадок' : n === 1 ? '1 пересадка' : `${n} пересадки`

type Props = { amount: number }

export default function Transfers({ amount }: Props) {
  return (
    <div className={styles.transfers}>
      <div className={styles.label}>Пересадки</div>
      <div className={styles.value}>{labels(amount)}</div>
    </div>
  )
}
