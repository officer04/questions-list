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

export function isPaginatedOptionsResponse(value: unknown): value is PaginatedOptionsResponse {
  if (!value || typeof value !== 'object') return false
  if (!('total' in value) || typeof value.total !== 'number') return false
  if (!('data' in value) || !Array.isArray(value.data)) return false

  return value.data.every(
    (option: unknown) =>
      !!option &&
      typeof option === 'object' &&
      'id' in option &&
      typeof option.id === 'number' &&
      'title' in option &&
      typeof option.title === 'string',
  )
}
