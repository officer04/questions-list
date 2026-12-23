import type { PublicQuestionDto } from '../api/types'

export interface QuestionCardProps {
  question: PublicQuestionDto
}

export interface QuestionOverviewProps {
  question: Pick<PublicQuestionDto, 'title' | 'description' | 'imageSrc'>
}

export interface QuestionMetricsProps {
  rate: number
  complexity: number
  variant?: 'compact' | 'default'
  className?: string
}

export interface QuestionAnswersProps {
  question: Pick<PublicQuestionDto, 'shortAnswer' | 'longAnswer' | 'description' | 'code'>
}

export interface QuestionInfoProps {
  question: Pick<
    PublicQuestionDto,
    'rate' | 'complexity' | 'questionSkills' | 'keywords' | 'createdBy'
  >
}

export interface QuestionAuthorProps {
  username: string
}
