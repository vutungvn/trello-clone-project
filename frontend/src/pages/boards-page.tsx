import { useTranslation } from 'react-i18next'
import { PlaceholderPage } from './placeholder-page'

export function BoardsPage() {
  const { t } = useTranslation()
  return <PlaceholderPage code="MH-03" title={t('screens.boards')} icon="view_kanban" />
}
