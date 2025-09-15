import { useEffect, useState } from 'react'
import Tab from './Tab'
import styles from './Tabs.module.css'

import type { SortType } from '@/shared/types/ticket'

type Props = {
  value?: SortType
  onChange?: (v: SortType) => void
}

const OPTIONS: { value: SortType; label: string }[] = [
  { value: 'cheapest', label: 'Самый дешевый' },
  { value: 'fastest', label: 'Самый быстрый' },
  { value: 'optimal', label: 'Самый оптимальный' },
]

export default function Tabs({ value, onChange }: Props) {
  const [inner, setInner] = useState<SortType>('cheapest')

  useEffect(() => {
    if (value !== undefined) {
      setInner(value)
    }
  }, [value])

  const current = value ?? inner
  const handleChange = (v: SortType) => {
    if (onChange) onChange(v)
    else setInner(v)
  }

  return (
    <div className={styles.tabs} role="tablist" aria-label="Сортировка билетов">
      {OPTIONS.map((opt) => (
        <Tab
          key={opt.value}
          active={current === opt.value}
          onClick={() => handleChange(opt.value)}
          aria-selected={current === opt.value}
        >
          {opt.label}
        </Tab>
      ))}
    </div>
  )
}
