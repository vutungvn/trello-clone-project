import { useTranslation } from 'react-i18next'
import { useParams } from 'react-router'
import { PlaceholderPage } from './placeholder-page'

export function BoardPage() {
  const { boardId } = useParams()
  const { t } = useTranslation()
  return <PlaceholderPage code="MH-06" title={t('screens.board')} icon="view_column" detail={`Board: ${boardId}`} />
}
