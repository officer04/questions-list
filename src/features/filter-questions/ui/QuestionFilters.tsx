import type { QuestionFiltersProps } from './types'
import { FilterSection } from './FilterSection'
import { OptionGroup } from './OptionGroup'
import { Button } from '../../../shared/ui/button'
import { SearchField } from './SearchField'
import { useFilterOptions } from '../model/use-filter-options'
import styles from './QuestionFilters.module.scss'
import { FilterOptionsSkeleton } from './FilterOptionsSkeleton'
export function QuestionFilters({ filters }: QuestionFiltersProps) {
  const { specializations, skills, isLoading, isError, isSuccess, retry } = useFilterOptions({
    page: 1,
    limit: 100,
  })
  return (
    <div>
      <SearchField key={filters.title} title={filters.title} update={filters.update} />
      {isLoading && <FilterOptionsSkeleton />}
      {isError && (
        <p role="alert">
          Не удалось загрузить фильтры.{' '}
          <Button type="button" onClick={retry}>
            Повторить
          </Button>
        </p>
      )}
      {isSuccess && (
        <>
          <FilterSection title="Специализация">
            <OptionGroup
              options={specializations.currentData?.data ?? []}
              selected={filters.specializationId ? [filters.specializationId] : []}
              onSelect={filters.selectSpecialization}
            />
          </FilterSection>
          <FilterSection title="Навыки">
            <OptionGroup
              options={skills.currentData?.data ?? []}
              selected={filters.skills.map(Number)}
              onSelect={(id) => filters.toggleSkill(id)}
            />
          </FilterSection>
        </>
      )}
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
