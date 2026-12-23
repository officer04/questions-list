export interface ApiOption {
  id: number
  title: string
}

export interface PaginatedOptionsResponse {
  total: number
  page: number
  limit: number
  data: ApiOption[]
}
