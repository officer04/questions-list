import { baseApi } from '../../../shared/api'
import type { SkillsParams, SkillsResponse } from './types'

const skillsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSkills: builder.query<SkillsResponse, SkillsParams | void>({
      query: (params) => ({
        url: '/skills',
        params: params ?? {},
      }),
    }),
  }),
})

export const { useGetSkillsQuery } = skillsApi
