import { useState } from 'react'
import type { QuestionFiltersProps } from './types'
import { FilterSection } from './FilterSection'
import { OptionGroup } from './OptionGroup'
import { Button } from '../../../shared/ui/button'
import { SearchField } from './SearchField'
import { useFilterOptions } from '../model/use-filter-options'
import styles from './QuestionFilters.module.scss'
import { FilterOptionsSkeleton } from './FilterOptionsSkeleton'
export function QuestionFilters({ filters }: QuestionFiltersProps) {
  const [skillsPage, setSkillsPage] = useState(1)
  const [specializationsPage, setSpecializationsPage] = useState(1)
  const { specializations, skills } = useFilterOptions({
    skillsPage,
    specializationsPage,
    limit: 100,
  })
  return (
    <div>
      <SearchField title={filters.title} update={filters.update} />
      <FilterSection title="Специализация">
        {specializations.isFetching && !specializations.currentData && (
          <FilterOptionsSkeleton groups={1} />
        )}
        {specializations.isError && <p>Не удалось загрузить специализации.</p>}
        {specializations.currentData && (
          <OptionGroup
            options={specializations.currentData.data}
            selected={filters.specializationId ? [filters.specializationId] : []}
            onSelect={filters.selectSpecialization}
            page={specializationsPage}
            totalPages={Math.ceil(
              specializations.currentData.total / specializations.currentData.limit,
            )}
            onPageChange={setSpecializationsPage}
            label="Страницы специализаций"
          />
        )}
        {specializations.currentData?.total === 0 && <p>Специализации не найдены.</p>}
      </FilterSection>
      <FilterSection title="Навыки">
        {skills.isFetching && !skills.currentData && <FilterOptionsSkeleton groups={1} />}
        {skills.isError && <p>Не удалось загрузить навыки.</p>}
        {skills.currentData && (
          <OptionGroup
            options={skills.currentData.data}
            selected={filters.skills.map(Number)}
            onSelect={filters.toggleSkill}
            page={skillsPage}
            totalPages={Math.ceil(skills.currentData.total / skills.currentData.limit)}
            onPageChange={setSkillsPage}
            label="Страницы навыков"
          />
        )}
        {skills.currentData?.total === 0 && <p>Навыки не найдены.</p>}
      </FilterSection>
      <FilterSection title="Уровень сложности">
        {[
          [1, 2, 3],
          [4, 5, 6],
          [7, 8],
          [9, 10],
        ].map((values) => {
          const selected = values.every((v) => filters.complexity.includes(v))
          return (
            <Button
              key={values[0]}
              type="button"
              aria-pressed={selected}
              className={styles.filterChip + (selected ? ' ' + styles.isSelected : '')}
              onClick={() => filters.toggleComplexity(values)}
            >
              {values[0]}–{values.at(-1)}
            </Button>
          )
        })}
      </FilterSection>
      <FilterSection title="Рейтинг">
        {[1, 2, 3, 4, 5].map((value) => (
          <Button
            key={value}
            type="button"
            aria-pressed={filters.rate.includes(value)}
            className={
              styles.filterChip + (filters.rate.includes(value) ? ' ' + styles.isSelected : '')
            }
            onClick={() => filters.toggleRate(value)}
          >
            {value}
          </Button>
        ))}
      </FilterSection>
      <Button className={styles.showMore} variant="ghost" onClick={filters.reset}>
        Сбросить фильтры
      </Button>
    </div>
  )
}
