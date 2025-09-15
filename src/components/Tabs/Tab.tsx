type Props = {
  active?: boolean
  children: React.ReactNode
  onClick?: () => void
} & React.ButtonHTMLAttributes<HTMLButtonElement>

import styles from './Tabs.module.css'

export default function Tab({ active, children, onClick, ...rest }: Props) {
  return (
    <button
      type="button"
      role="tab"
      className={`${styles.tab} ${active ? styles.tabActive : ''}`}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  )
}
