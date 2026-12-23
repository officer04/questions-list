import type { PublicQuestionDto } from '../../api/types'

export interface QuestionInfoProps {
  question: Pick<
    PublicQuestionDto,
    'rate' | 'complexity' | 'questionSkills' | 'keywords' | 'createdBy'
  >
}
