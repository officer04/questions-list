import { Skeleton } from '../../../shared/ui/skeleton'
import {
  QuestionOverviewSkeleton,
  QuestionAnswersSkeleton,
  QuestionInfoSkeleton,
  QuestionAuthorSkeleton,
} from '../../../entities/question'
import styles from './QuestionDetailPage.module.scss'

export function QuestionDetailSkeleton() {
  return (
    <main className={styles.page} aria-busy="true" role="status" aria-label="Загрузка вопроса">
      <Skeleton width={70} height={14} />
      <div className={styles.questionsLayout}>
        <div className={styles.mainColumn}>
          <QuestionOverviewSkeleton />
          <section className={`${styles.card} ${styles.adjacent}`}>
            <Skeleton width={90} height={14} />
            <Skeleton width={90} height={14} />
          </section>
          <QuestionAnswersSkeleton />
        </div>
        <aside className={styles.sideColumn}>
          <QuestionInfoSkeleton />
          <QuestionAuthorSkeleton />
        </aside>
      </div>
    </main>
  )
}
