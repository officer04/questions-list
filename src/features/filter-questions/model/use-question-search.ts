import { useEffect, useRef, useState } from 'react'
import debounce from 'lodash.debounce'
import type { QuestionFilters } from './types'

export function useQuestionSearch(title: string, update: QuestionFilters['update']) {
  const [draft, setDraft] = useState(title)
  const appliedTitle = useRef(title)

  useEffect(() => {
    if (appliedTitle.current !== title) {
      appliedTitle.current = title
      setDraft((value) => (value.trim() === title ? value : title))
      return
    }
    if (draft.trim() === title) return
    const updateSearch = debounce(update, 400)
    updateSearch('title', draft.trim(), true)
    return () => updateSearch.cancel()
  }, [draft, title, update])

  return { draft, setDraft }
}
