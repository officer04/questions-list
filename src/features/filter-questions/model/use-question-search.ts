import { useEffect, useState } from 'react'
import type { QuestionFilters } from './types'

export function useQuestionSearch(title: string, update: QuestionFilters['update']) {
  const [draft, setDraft] = useState(title)

  useEffect(() => {
    if (draft.trim() === title) return
    const timer = setTimeout(() => update('title', draft.trim(), true), 400)
    return () => clearTimeout(timer)
  }, [draft, title, update])

  return { draft, setDraft }
}
