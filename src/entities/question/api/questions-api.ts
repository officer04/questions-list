import { baseApi } from '../../../shared/api'
import type { PublicQuestionDto, PublicQuestionsResponse } from './types'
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
    getPublicQuestionById: builder.query<PublicQuestionDto, number>({
      query: (id) => ({ url: '/questions/public-questions/' + id }),
    }),
    getPublicQuestions: builder.query<PublicQuestionsResponse, PublicQuestionsParams | void>({
      query: (params) => ({ url: '/questions/public-questions', params: params ?? {} }),
    }),
  }),
})
export const { useGetPublicQuestionsQuery, useGetPublicQuestionByIdQuery } = questionsApi
