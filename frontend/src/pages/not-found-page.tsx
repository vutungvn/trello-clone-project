import { useTranslation } from 'react-i18next'
import { PlaceholderPage } from './placeholder-page'

export function NotFoundPage() {
  const { t } = useTranslation()
  return <PlaceholderPage code="MH-10" title={t('screens.notFound')} icon="search_off" />
}
