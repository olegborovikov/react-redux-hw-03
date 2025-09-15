import styles from './StopsFilter.module.css'
import type { StopCount } from '@/shared/filter'

type Props = {
  selected: StopCount[]
  onToggle: (n: StopCount) => void
}

const OPTIONS: { value: StopCount; label: string }[] = [
  { value: 0, label: 'Без пересадок' },
  { value: 1, label: '1 пересадок' },
  { value: 2, label: '2 пересадок' },
  { value: 3, label: '3 пересадок' },
]

export default function StopsFilter({ selected, onToggle }: Props) {
  return (
    <section className={styles.group}>
      <h3 className={styles.title}>Количество пересадок</h3>
      <div className={styles.list}>
        {OPTIONS.map((opt) => (
          <label key={opt.value} className={styles.item}>
            <input
              type="checkbox"
              checked={selected.includes(opt.value)}
              onChange={() => onToggle(opt.value)}
            />
            {opt.label}
          </label>
        ))}
      </div>
    </section>
  )
}
