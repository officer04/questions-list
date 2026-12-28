import { Skeleton } from '../../../../shared/ui/skeleton'
import surfaceStyles from '../QuestionSurface.module.scss'
import styles from './QuestionInfo.module.scss'

export function QuestionInfoSkeleton() {
  return (
    <section className={`${surfaceStyles.card} ${styles.info}`}>
      <Skeleton width={60} height={12} />
      <br />
      <Skeleton width="70%" height={18} />
      <br />
      <Skeleton width={50} height={12} />
      <br />
      <Skeleton width="90%" height={22} />
    </section>
  )
}
