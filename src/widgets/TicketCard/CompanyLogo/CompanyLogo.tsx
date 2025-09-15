import styles from './CompanyLogo.module.css'
import { COMPANY_LOGO, COMPANY_LABEL } from '@/shared/companies'
import type { CompanySlug } from '@/shared/types/ticket'

type Props = { company: CompanySlug }

export default function CompanyLogo({ company }: Props) {
  const src = COMPANY_LOGO[company]
  const alt = COMPANY_LABEL[company]

  return src ? (
    <img src={src} alt={alt} className={styles.img} />
  ) : (
    <span className={styles.fallback}>{alt}</span>
  )
}
