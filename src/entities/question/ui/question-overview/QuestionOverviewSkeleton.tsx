import { Skeleton } from '../../../../shared/ui/skeleton'
import surfaceStyles from '../QuestionSurface.module.scss'
import styles from './QuestionOverview.module.scss'

export function QuestionOverviewSkeleton() {
  return (
    <section className={`${surfaceStyles.card} ${styles.overview}`}>
      <div className={styles.imageWrap}>
        <Skeleton height="100%" />
      </div>
      <div className={styles.content}>
        <Skeleton width="100%" height={22} />
        <br />
        <Skeleton width="80%" height={12} />
      </div>
    </section>
  )
}
