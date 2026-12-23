import { baseApi } from '../../../shared/api'
import type { SpecializationsParams, SpecializationsResponse } from './types'

const specializationsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSpecializations: builder.query<SpecializationsResponse, SpecializationsParams | void>({
      query: (params) => ({
        url: '/specializations',
        params: params ?? {},
      }),
    }),
  }),
})

export const { useGetSpecializationsQuery } = specializationsApi
