import type { useQuestionFilters } from './use-question-filters'

export type QuestionFilters = ReturnType<typeof useQuestionFilters>

export interface FilterOptionsParams {
  skillsPage: number
  specializationsPage: number
  limit: number
}
