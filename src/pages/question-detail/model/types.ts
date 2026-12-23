import type { PublicQuestionsParams } from '../../../entities/question'

export interface QuestionNavigationParams {
  id: number
  validId: boolean
  query: PublicQuestionsParams
  search: string
}
