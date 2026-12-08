import { useTranslation } from 'react-i18next'
import { PlaceholderPage } from './placeholder-page'

export function RegisterPage() {
  const { t } = useTranslation()
  return <PlaceholderPage code="MH-01" title={t('screens.register')} icon="person_add" />
}
