import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { PublicQuestionDto } from '../../../entities/question'
import type { QuestionFilters } from '../model/use-question-filters'
import styles from './FilterPanel.module.scss'
import { FilterOptionsSkeleton } from './QuestionsSkeleton'
function SearchField({ title, update }: Pick<QuestionFilters, 'title' | 'update'>) {
  const [draft, setDraft] = useState(title)
  useEffect(() => {
    if (draft.trim() === title) return
    const timer = setTimeout(() => update('title', draft.trim(), true), 400)
    return () => clearTimeout(timer)
  }, [draft, title, update])
  return (
    <label className={styles.searchField}>
      <input
        type="search"
        placeholder="Введите запрос..."
        aria-label="Поиск по вопросам"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
      />
    </label>
  )
}
function FilterSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={styles.filterSection}>
      <h3>{title}</h3>
      <div className={styles.filterOptions}>{children}</div>
    </section>
  )
}
function OptionGroup({
  options,
  selected,
  onSelect,
}: {
  options: { id: number; title: string }[]
  selected: number[]
  onSelect: (id: number) => void
}) {
  const [expanded, setExpanded] = useState(false)
  return (
    <>
      {(expanded ? options : options.slice(0, 6)).map((option) => (
        <button
          key={option.id}
          type="button"
          className={
            styles.filterChip + (selected.includes(option.id) ? ' ' + styles.isSelected : '')
          }
          aria-pressed={selected.includes(option.id)}
          onClick={() => onSelect(option.id)}
        >
          {option.title}
        </button>
      ))}
      {options.length > 6 && (
        <button className={styles.showMore} type="button" onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Свернуть' : 'Посмотреть все'}
        </button>
      )}
    </>
  )
}
export function FilterPanel({
  filters,
  questions,
  isLoading,
}: {
  filters: QuestionFilters
  questions: PublicQuestionDto[]
  isLoading: boolean
}) {
  const skills = [
    ...new Map(
      questions.flatMap((question) =>
        question.questionSkills.map(
          (skill) => [skill.id, { id: skill.id, title: skill.title }] as const,
        ),
      ),
    ).values(),
  ]
  const specializations = [
    ...new Map(
      questions.flatMap((question) =>
        question.questionSpecializations.map(
          (specialization) =>
            [specialization.id, { id: specialization.id, title: specialization.title }] as const,
        ),
      ),
    ).values(),
  ]
  const toggle = (key: string, values: number[], value: number) =>
    filters.update(
      key,
      (values.includes(value) ? values.filter((v) => v !== value) : [...values, value]).join(','),
    )
  return (
    <aside className={styles.filterPanel} aria-label="Фильтры вопросов">
      <SearchField key={filters.title} title={filters.title} update={filters.update} />
      {isLoading && <FilterOptionsSkeleton />}
      {!isLoading && (
        <>
          <FilterSection title="Специализация">
            <OptionGroup
              options={specializations}
              selected={filters.specializationId ? [filters.specializationId] : []}
              onSelect={(id) =>
                filters.update(
                  'specializationId',
                  filters.specializationId === id ? '' : String(id),
                )
              }
            />
          </FilterSection>
          <FilterSection title="Навыки">
            <OptionGroup
              options={skills}
              selected={filters.skills.map(Number)}
              onSelect={(id) => toggle('skills', filters.skills.map(Number), id)}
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
            <button
              key={values[0]}
              type="button"
              aria-pressed={selected}
              className={styles.filterChip + (selected ? ' ' + styles.isSelected : '')}
              onClick={() =>
                filters.update(
                  'complexity',
                  (selected
                    ? filters.complexity.filter((v) => !values.includes(v))
                    : [...new Set([...filters.complexity, ...values])]
                  ).join(','),
                )
              }
            >
              {values[0]}–{values.at(-1)}
            </button>
          )
        })}
      </FilterSection>
      <FilterSection title="Рейтинг">
        {[1, 2, 3, 4, 5].map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={filters.rate.includes(value)}
            className={
              styles.filterChip + (filters.rate.includes(value) ? ' ' + styles.isSelected : '')
            }
            onClick={() => toggle('rate', filters.rate, value)}
          >
            {value}
          </button>
        ))}
      </FilterSection>
      <button className={styles.showMore} type="button" onClick={filters.reset}>
        Сбросить фильтры
      </button>
    </aside>
  )
}
