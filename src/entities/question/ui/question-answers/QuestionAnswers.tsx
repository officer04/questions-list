import { useId, useState } from 'react'
import { Button } from '../../../../shared/ui/button'
import { Skeleton } from '../../../../shared/ui/skeleton'
import { toPlainText } from '../../lib/toPlainText'
import type { QuestionAnswersProps } from './types'
import surfaceStyles from '../QuestionSurface.module.scss'
import styles from './QuestionAnswers.module.scss'

export function QuestionAnswers({ question }: QuestionAnswersProps) {
  const [expanded, setExpanded] = useState(false)
  const answerId = useId()
  const answer = toPlainText(question.longAnswer || question.shortAnswer || '')
  return (
    <>
      <section className={`${surfaceStyles.card} ${styles.answer}`}>
        <h2>Краткий ответ</h2>
        <p>
          {toPlainText(
            question.shortAnswer || question.description || 'Краткий ответ пока не добавлен.',
          )}
        </p>
      </section>
      <section className={`${surfaceStyles.card} ${styles.answer}`}>
        <h2>Развёрнутый ответ</h2>
        {question.code && <pre className={styles.code}>{toPlainText(question.code)}</pre>}
        {answer ? (
          <div id={answerId} className={expanded ? styles.fullAnswer : styles.clampedAnswer}>
            <p>{answer}</p>
          </div>
        ) : (
          <p>Развёрнутый ответ пока не добавлен.</p>
        )}
        {answer.length > 500 && (
          <Button
            variant="ghost"
            className={styles.expand}
            aria-expanded={expanded}
            aria-controls={answerId}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? 'Свернуть' : 'Развернуть'} {expanded ? '⌃' : '⌄'}
          </Button>
        )}
      </section>
    </>
  )
}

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
