import { Skeleton } from '../../../../shared/ui/skeleton'
import surfaceStyles from '../QuestionSurface.module.scss'
import styles from './QuestionAuthor.module.scss'

export function QuestionAuthorSkeleton() {
  return (
    <section className={`${surfaceStyles.card} ${styles.authorCard}`}>
      <Skeleton width={28} height={28} />
      <Skeleton width={100} height={14} />
    </section>
  )
}
