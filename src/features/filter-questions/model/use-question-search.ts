import { useEffect, useState } from 'react'
import debounce from 'lodash.debounce'
import type { QuestionFilters } from './types'

export function useQuestionSearch(title: string, update: QuestionFilters['update']) {
  const [draft, setDraft] = useState(title)

  useEffect(() => {
    if (draft.trim() === title) return
    const updateSearch = debounce(update, 400)
    updateSearch('title', draft.trim(), true)
    return () => updateSearch.cancel()
  }, [draft, title, update])

  return { draft, setDraft }
}
