import { useGetSpecializationsQuery } from '../../../entities/specialization'
import { useGetSkillsQuery } from '../../../entities/skill'

export function useFilterOptions() {
  const specializations = useGetSpecializationsQuery()
  const skills = useGetSkillsQuery({ page: 1, limit: 10 })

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
