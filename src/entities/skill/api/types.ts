import type { ApiOption } from '../../../shared/api'

export interface SkillsParams {
  page?: number
  limit?: number
  specializations?: number[]
  authorId?: string
  title?: string
  specializationIds?: string
}

export interface SkillsResponse {
  total: number
  page: number
  limit: number
  data: ApiOption[]
}
