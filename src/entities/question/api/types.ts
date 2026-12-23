export interface QuestionAuthorDto {
  id: string
  username: string
}

export interface QuestionSkillDto {
  id: number
  title: string
  description: string
  imageSrc: string
  createdAt: string
  updatedAt: string
}

export interface QuestionTopicDto {
  id: number
  title: string
  description: string
  imageSrc: string
  createdAt: string
  updatedAt: string
}

export interface QuestionSpecializationDto {
  ownerId: string
  archivedAt: string
  skillIds: number[]
  id: number
  title: string
  slug: string
  description: string
  imageSrc: string
  createdAt: string
  updatedAt: string
  createdBy: QuestionAuthorDto
}

export interface PublicQuestionDto {
  id: number
  title: string
  slug: string
  description: string
  code: string
  imageSrc: string
  keywords: string[]
  longAnswer: string
  shortAnswer: string
  status: string
  rate: number
  complexity: number
  createdById: string
  updatedById: string
  questionSpecializations: QuestionSpecializationDto[]
  questionSkills: QuestionSkillDto[]
  questionTopics: QuestionTopicDto[]
  createdAt: string
  updatedAt: string
  createdBy: QuestionAuthorDto
  updatedBy: QuestionAuthorDto
}

export interface PublicQuestionsResponse {
  total: number
  page: number
  limit: number
  data: PublicQuestionDto[]
}

export interface QuestionsApiErrorDto {
  message: string
  statusCode: number
  description: string
}

export interface PublicQuestionsParams {
  page?: number
  limit?: number
  title?: string
  titleOrDescription?: string
  skills?: string[]
  skillFilterMode?: string
  topics?: string[]
  complexity?: number[]
  collection?: number
  article?: number
  rate?: number[]
  keywords?: string[]
  specializationId?: number
  specializationSlug?: string
  createdAtFrom?: string
  createdAtTo?: string
  orderBy?: 'createdAt' | 'title' | 'rate' | 'complexity' | 'createdById'
  order?: 'ASC' | 'DESC'
  random?: boolean
}
