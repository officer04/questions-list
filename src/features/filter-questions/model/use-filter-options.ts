import { useGetSpecializationsQuery } from '../../../entities/specialization'
import { useGetSkillsQuery } from '../../../entities/skill'
import type { FilterOptionsParams } from './types'

export function useFilterOptions(params: FilterOptionsParams) {
  const specializations = useGetSpecializationsQuery({
    page: params.specializationsPage,
    limit: params.limit,
  })
  const skills = useGetSkillsQuery({ page: params.skillsPage, limit: params.limit })

  return {
    specializations,
    skills,
  }
}
