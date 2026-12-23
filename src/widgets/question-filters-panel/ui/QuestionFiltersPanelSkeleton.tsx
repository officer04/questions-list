import { FilterOptionsSkeleton } from '../../../features/filter-questions'
import { Skeleton } from '../../../shared/ui/skeleton'
import styles from './QuestionFiltersPanel.module.scss'

export function QuestionFiltersPanelSkeleton() {
  return (
    <aside className={styles.panel} aria-label="Загрузка панели фильтров" aria-busy="true">
      <Skeleton height={48} />
      <FilterOptionsSkeleton />
      {[100, 50].map((width) => (
        <div className={styles.group} key={width}>
          <Skeleton width={width} height={10} />
          <Skeleton width="80%" height={42} />
        </div>
      ))}
    </aside>
  )
}
