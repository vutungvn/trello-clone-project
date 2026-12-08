import { useTranslation } from 'react-i18next'
import { PlaceholderPage } from './placeholder-page'

export function ProfilePage() {
  const { t } = useTranslation()
  return <PlaceholderPage code="MH-09" title={t('screens.profile')} icon="account_circle" />
}
