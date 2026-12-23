import { useId } from 'react'
import { Skeleton } from '../../../../shared/ui/skeleton'
import { toPlainText } from '../../lib/toPlainText'
import type { QuestionOverviewProps } from './types'
import surfaceStyles from '../QuestionSurface.module.scss'
import styles from './QuestionOverview.module.scss'

export function QuestionOverview({ question }: QuestionOverviewProps) {
  const titleId = useId()
  return (
    <section className={`${surfaceStyles.card} ${styles.overview}`} aria-labelledby={titleId}>
      <div className={styles.imageWrap}>
        {question.imageSrc ? (
          <img src={question.imageSrc} alt="" />
        ) : (
          <span aria-hidden="true">?</span>
        )}
      </div>
      <div className={styles.content}>
        <h1 id={titleId}>{question.title}</h1>
        {question.description && <p>{toPlainText(question.description)}</p>}
      </div>
    </section>
  )
}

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
