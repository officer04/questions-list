import type { PublicQuestionDto } from '../../api/types'

export interface QuestionOverviewProps {
  question: Pick<PublicQuestionDto, 'title' | 'description' | 'imageSrc'>
}
