import styles from './LoadMoreButton.module.css'

type Props = {
  onClick?: () => void
}

export default function LoadMoreButton({ onClick }: Props) {
  return (
    <button className={styles.button} onClick={onClick}>
      Загрузить еще билеты
    </button>
  )
}
