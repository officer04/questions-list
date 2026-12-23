import type { useQuestionFilters } from './use-question-filters'

export type QuestionFilters = ReturnType<typeof useQuestionFilters>

export interface FilterOptionsParams {
  page: number
  limit: number
}
