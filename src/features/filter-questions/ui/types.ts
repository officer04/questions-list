import type { ReactNode } from 'react'
import type { QuestionFilters } from '../model/types'

export type SearchFieldProps = Pick<QuestionFilters, 'title' | 'update'>

export interface FilterSectionProps {
  title: string
  children: ReactNode
}

export interface OptionGroupProps {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
  label: string
  options: { id: number; title: string }[]
  selected: number[]
  onSelect: (id: number) => void
}

export interface QuestionFiltersProps {
  filters: QuestionFilters
}

export interface FilterOptionsSkeletonProps {
  groups?: number
}
