import { useGetSpecializationsQuery } from '../../../entities/specialization'
import { useGetSkillsQuery } from '../../../entities/skill'
import type { FilterOptionsParams } from './types'

export function useFilterOptions(params: FilterOptionsParams) {
  const specializations = useGetSpecializationsQuery(params)
  const skills = useGetSkillsQuery(params)

  function retry() {
    if (specializations.isError) specializations.refetch()
    if (skills.isError) skills.refetch()
  }

  return {
    specializations,
    skills,
    isLoading: specializations.isLoading || skills.isLoading,
    isError: specializations.isError || skills.isError,
    isSuccess: specializations.isSuccess && skills.isSuccess,
    retry,
  }
}
