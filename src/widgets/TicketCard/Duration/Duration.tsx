import styles from './Duration.module.css'

function fmt(min: number) {
  const h = Math.floor(min / 60)
  const m = min % 60
  return `${h} ч ${m} мин`
}

export default function Duration({ minutes }: { minutes: number }) {
  return (
    <div className={styles.duration}>
      <div className={styles.label}>В пути</div>
      <div className={styles.value}>{fmt(minutes)}</div>
    </div>
  )
}
