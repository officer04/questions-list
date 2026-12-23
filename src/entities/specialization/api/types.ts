import type { ApiOption } from '../../../shared/api'

export interface SpecializationsParams {
  page?: number
  limit?: number
  ownerId?: string
  includePlatform?: boolean
  authorId?: string
  title?: string
}

export interface SpecializationsResponse {
  total: number
  page: number
  limit: number
  data: ApiOption[]
}
