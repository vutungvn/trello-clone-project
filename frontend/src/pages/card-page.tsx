import { useTranslation } from 'react-i18next'
import { useParams } from 'react-router'
import { PlaceholderPage } from './placeholder-page'

export function CardPage() {
  const { cardId } = useParams()
  const { t } = useTranslation()
  return <PlaceholderPage code="MH-08" title={t('screens.card')} icon="subject" detail={`Card: ${cardId}`} />
}
