import { useParams } from 'react-router'
import { PlaceholderPage } from './placeholder-page'

export function BoardPage() {
  const { boardId } = useParams()
  return <PlaceholderPage code="MH-06" title="Bảng Kanban" icon="view_column" detail={`Board: ${boardId}`} />
}
