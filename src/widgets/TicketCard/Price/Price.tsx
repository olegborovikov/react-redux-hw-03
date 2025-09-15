import styles from './Price.module.css'

type Props = {
  value: number
}

export default function Price({ value }: Props) {
  return <div className={styles.price}>{value.toLocaleString('ru-RU')} ₽</div>
}
