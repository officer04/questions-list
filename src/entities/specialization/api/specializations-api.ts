import { baseApi, isPaginatedOptionsResponse } from '../../../shared/api'
import type { ApiOption } from '../../../shared/api'

const specializationsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSpecializations: builder.query<ApiOption[], void>({
      async queryFn(_arg, _api, _extraOptions, baseQuery) {
        const options: ApiOption[] = []
        let page = 1

        while (true) {
          const result = await baseQuery({ url: '/specializations', params: { page, limit: 100 } })
          if (result.error) return { error: result.error }
          if (!isPaginatedOptionsResponse(result.data)) {
            return { error: { status: 'CUSTOM_ERROR', error: 'Invalid specializations response' } }
          }

          options.push(...result.data.data)
          if (options.length >= result.data.total || result.data.data.length === 0) break
          page += 1
        }

        return { data: options }
      },
    }),
  }),
})

export const { useGetSpecializationsQuery } = specializationsApi
