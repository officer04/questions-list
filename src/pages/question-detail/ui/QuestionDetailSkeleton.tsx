import { Skeleton } from '../../../shared/ui/skeleton'
import styles from './QuestionDetailPage.module.scss'

export function QuestionDetailSkeleton() {
  return (
    <main className={styles.page} aria-busy="true" role="status" aria-label="Загрузка вопроса">
      <Skeleton width={70} height={14} />
      <div className={styles.questionsLayout}>
        <div className={styles.mainColumn}>
          <section className={`${styles.card} ${styles.hero}`}>
            <Skeleton width={88} height={88} />
            <div className={styles.skeletonHeading}>
              <Skeleton width="100%" height={22} />
              <br />
              <Skeleton width="80%" height={12} />
            </div>
          </section>
          <section className={`${styles.card} ${styles.adjacent}`}>
            <Skeleton width={90} height={14} />
            <Skeleton width={90} height={14} />
          </section>
          <section className={`${styles.card} ${styles.answerCard}`}>
            <Skeleton width={120} height={17} />
            <br />
            <Skeleton height={12} />
            <br />
            <Skeleton width="90%" height={12} />
            <br />
            <Skeleton width="80%" height={12} />
          </section>
          <section className={`${styles.card} ${styles.answerCard}`}>
            <Skeleton width={150} height={17} />
            <br />
            <Skeleton height={12} />
            <br />
            <Skeleton width="95%" height={12} />
            <br />
            <Skeleton width="85%" height={12} />
            <br />
            <Skeleton width="90%" height={12} />
          </section>
        </div>
        <aside className={styles.sideColumn}>
          <section className={`${styles.card} ${styles.infoCard}`}>
            <Skeleton width={60} height={12} />
            <br />
            <Skeleton width="70%" height={18} />
            <br />
            <Skeleton width={50} height={12} />
            <br />
            <Skeleton width="90%" height={22} />
          </section>
          <section className={`${styles.card} ${styles.authorCard}`}>
            <Skeleton width={28} height={28} />
            <Skeleton width={100} height={14} />
          </section>
        </aside>
      </div>
    </main>
  )
}
