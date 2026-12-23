import { QuestionFilters } from '../../../features/filter-questions'
import type { QuestionFiltersPanelProps } from './types'
import styles from './QuestionFiltersPanel.module.scss'

export function QuestionFiltersPanel({ filters }: QuestionFiltersPanelProps) {
  return (
    <aside className={styles.panel} aria-label="Фильтры вопросов">
      <QuestionFilters filters={filters} />
    </aside>
  )
}
