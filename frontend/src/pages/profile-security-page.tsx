import { useTranslation } from 'react-i18next'
import { PlaceholderPage } from './placeholder-page'

export function ProfileSecurityPage() {
  const { t } = useTranslation()
  return <PlaceholderPage code="MH-09b" title={t('screens.profileSecurity')} icon="lock" />
}
