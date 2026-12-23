import { baseApi } from '../../../shared/api'
import type {
  PublicQuestionDto,
  PublicQuestionsResponse,
  QuestionSkillDto,
  QuestionSpecializationDto,
} from './types'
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

const questionsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getQuestionFilterOptions: builder.query<
      { skills: { id: number; title: string }[]; specializations: { id: number; title: string }[] },
      void
    >({
      async queryFn(_arg, _api, _extraOptions, baseQuery) {
        const skills = new Map<number, { id: number; title: string }>()
        const specializations = new Map<number, { id: number; title: string }>()
        let page = 1
        let received = 0
        while (true) {
          const result = await baseQuery({
            url: '/questions/public-questions',
            params: { page, limit: 100 },
          })
          if (result.error) return { error: result.error }
          const response = result.data
          if (!isQuestionPage(response))
            return { error: { status: 'CUSTOM_ERROR', error: 'Invalid questions response' } }
          for (const question of response.data) {
            for (const skill of question.questionSkills ?? [])
              skills.set(skill.id, { id: skill.id, title: skill.title })
            for (const spec of question.questionSpecializations ?? [])
              specializations.set(spec.id, { id: spec.id, title: spec.title })
          }
          received += response.data.length
          if (received >= response.total || response.data.length === 0) break
          page++
        }
        return {
          data: { skills: [...skills.values()], specializations: [...specializations.values()] },
        }
      },
      keepUnusedDataFor: 3600,
    }),
    getPublicQuestionById: builder.query<PublicQuestionDto, number>({
      query: (id) => ({ url: '/questions/public-questions/' + id }),
    }),
    getPublicQuestions: builder.query<PublicQuestionsResponse, PublicQuestionsParams | void>({
      query: (params) => ({ url: '/questions/public-questions', params: params ?? {} }),
    }),
  }),
})
export const {
  useGetPublicQuestionsQuery,
  useGetPublicQuestionByIdQuery,
  useGetQuestionFilterOptionsQuery,
} = questionsApi

function isQuestionPage(value: unknown): value is PublicQuestionsResponse {
  if (
    !value ||
    typeof value !== 'object' ||
    !('total' in value) ||
    typeof value.total !== 'number' ||
    !('data' in value) ||
    !Array.isArray(value.data)
  )
    return false
  return value.data.every(
    (q: unknown) =>
      !!q &&
      typeof q === 'object' &&
      'id' in q &&
      typeof q.id === 'number' &&
      'title' in q &&
      typeof q.title === 'string' &&
      validOptions('questionSkills' in q ? q.questionSkills : []) &&
      validOptions('questionSpecializations' in q ? q.questionSpecializations : []),
  )
}
function validOptions(value: unknown): value is (QuestionSkillDto | QuestionSpecializationDto)[] {
  return (
    Array.isArray(value) &&
    value.every(
      (v: unknown) =>
        !!v &&
        typeof v === 'object' &&
        'id' in v &&
        typeof v.id === 'number' &&
        'title' in v &&
        typeof v.title === 'string',
    )
  )
}
