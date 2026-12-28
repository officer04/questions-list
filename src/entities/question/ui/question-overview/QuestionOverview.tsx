import { useId } from 'react'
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
