import { useTranslation } from 'react-i18next'
import { PlaceholderPage } from './placeholder-page'

export function LoginPage() {
  const { t } = useTranslation()
  return <PlaceholderPage code="MH-02" title={t('screens.login')} icon="login" />
}
