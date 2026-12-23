import { useGetSpecializationsQuery } from '../../../entities/specialization'
import { useGetSkillsQuery } from '../../../entities/skill'

export function useFilterOptions() {
  const specializations = useGetSpecializationsQuery()
  const skills = useGetSkillsQuery()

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
