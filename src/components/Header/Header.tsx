import plane from '@/assets/svg/image 6.svg'
import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <img src={plane} alt="plane" className={styles.iconPlane} />
      <h1 className={styles.title}>Поиск авиабилетов</h1>
    </header>
  )
}
