import pobedaLogo from '@/assets/logos/pobeda.svg'
import redWingsLogo from '@/assets/logos/red-wings.svg'
import s7Logo from '@/assets/logos/s7.svg'
import type { CompanySlug } from './types/ticket'

export const COMPANY_LABEL: Record<CompanySlug, string> = {
  pobeda: 'Победа',
  redwings: 'Red Wings',
  s7: 'S7 Airlines',
}

export const COMPANY_LOGO: Record<CompanySlug, string> = {
  pobeda: pobedaLogo,
  redwings: redWingsLogo,
  s7: s7Logo,
}
