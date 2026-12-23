import type { PublicQuestionDto } from '../../api/types'

export interface QuestionAnswersProps {
  question: Pick<PublicQuestionDto, 'shortAnswer' | 'longAnswer' | 'description' | 'code'>
}
