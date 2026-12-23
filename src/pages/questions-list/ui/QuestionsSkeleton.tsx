import { Skeleton } from '../../../shared/ui/skeleton'
import pageStyles from './QuestionsListPage.module.scss'
import filterStyles from './FilterPanel.module.scss'
import styles from './QuestionsSkeleton.module.scss'
export function QuestionListSkeleton() {
  return (
    <div role="status" aria-label="Загрузка вопросов" className={styles.list}>
      <Skeleton width={150} height={17} />
      {Array.from({ length: 10 }, (_, id) => (
        <div key={id} className={styles.card}>
          <Skeleton width={6} height={6} />
          <Skeleton width={id % 2 ? '65%' : '82%'} height={24} />
          <Skeleton width={24} height={24} />
        </div>
      ))}
      <div className={styles.pagination}>
        {[1, 2, 3, 4, 5, 6].map((id) => (
          <Skeleton key={id} width={28} height={28} />
        ))}
      </div>
    </div>
  )
}
export function FilterOptionsSkeleton() {
  return (
    <div role="status" aria-label="Загрузка фильтров" className={styles.groups}>
      {[1, 2].map((id) => (
        <div key={id} className={styles.group}>
          <Skeleton width={90} height={10} />
          <div className={styles.chips}>
            {[80, 110, 90, 65, 60, 100].map((width, index) => (
              <Skeleton key={index} width={width} height={42} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
export function QuestionsPageSkeleton() {
  return (
    <div className={pageStyles.questionsPage} aria-busy="true">
      <main className={pageStyles.questionsLayout}>
        <section className={pageStyles.questionsPanel}>
          <div className={styles.heading}>
            <Skeleton width="65%" height={29} />
          </div>
          <QuestionListSkeleton />
        </section>
        <aside className={filterStyles.filterPanel} aria-label="Загрузка панели фильтров">
          <Skeleton height={48} />
          <FilterOptionsSkeleton />
          <div className={styles.group}>
            <Skeleton width={100} height={10} />
            <Skeleton width="80%" height={42} />
          </div>
          <div className={styles.group}>
            <Skeleton width={50} height={10} />
            <Skeleton width="65%" height={42} />
          </div>
        </aside>
      </main>
    </div>
  )
}
