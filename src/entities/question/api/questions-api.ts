import { baseApi } from '../../../shared/api'
import type { PublicQuestionDto, PublicQuestionsResponse, PublicQuestionsParams } from './types'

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
export const {
  useGetPublicQuestionsQuery,
  useLazyGetPublicQuestionsQuery,
  useGetPublicQuestionByIdQuery,
} = questionsApi
