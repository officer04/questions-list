import { Skeleton } from '../../../../shared/ui/skeleton'
import surfaceStyles from '../QuestionSurface.module.scss'
import styles from './QuestionAnswers.module.scss'

export function QuestionAnswersSkeleton() {
  return (
    <>
      {[120, 150].map((width) => (
        <section className={`${surfaceStyles.card} ${styles.answer}`} key={width}>
          <Skeleton width={width} height={17} />
          <br />
          <Skeleton height={12} />
          <br />
          <Skeleton width="90%" height={12} />
          <br />
          <Skeleton width="80%" height={12} />
        </section>
      ))}
    </>
  )
}
