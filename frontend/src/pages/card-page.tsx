import { useParams } from 'react-router'
import { PlaceholderPage } from './placeholder-page'

export function CardPage() {
  const { cardId } = useParams()
  return <PlaceholderPage code="MH-08" title="Chi tiết card" icon="subject" detail={`Card: ${cardId}`} />
}
