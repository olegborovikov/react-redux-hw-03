import styles from './Filters.module.css'
import type { CompanySlug } from '@/shared/filter'

type Props = {
  selected: CompanySlug[]
  onToggle: (c: CompanySlug) => void
}

const OPTIONS: { value: CompanySlug; label: string }[] = [
  { value: 'pobeda', label: 'Победа' },
  { value: 'redwings', label: 'Red Wings' },
  { value: 's7', label: 'S7 Airlines' },
]

export default function CompaniesFilter({ selected, onToggle }: Props) {
  return (
    <section className={styles.group}>
      <h3 className={styles.title}>Компании</h3>
      <div className={styles.list}>
        {OPTIONS.map((opt) => (
          <label key={opt.value} className={styles.radioLike}>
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
