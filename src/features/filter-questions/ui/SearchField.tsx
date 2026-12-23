import { Input } from '../../../shared/ui/input'
import { useQuestionSearch } from '../model/use-question-search'
import type { SearchFieldProps } from './types'

export function SearchField({ title, update }: SearchFieldProps) {
  const { draft, setDraft } = useQuestionSearch(title, update)
  return (
    <Input
      type="search"
      placeholder="Введите запрос..."
      aria-label="Поиск по вопросам"
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
    />
  )
}
