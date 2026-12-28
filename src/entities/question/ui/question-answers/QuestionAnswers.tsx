import { useId, useMemo, useState } from 'react'
import { Button } from '../../../../shared/ui/button'
import { toPlainText } from '../../lib/toPlainText'
import type { QuestionAnswersProps } from './types'
import surfaceStyles from '../QuestionSurface.module.scss'
import styles from './QuestionAnswers.module.scss'

export function QuestionAnswers({ question }: QuestionAnswersProps) {
  const [expanded, setExpanded] = useState(false)
  const answerId = useId()
  const shortAnswerHtml =
    question.shortAnswer || question.description || 'Краткий ответ пока не добавлен.'
  const longAnswerHtml = question.longAnswer || question.shortAnswer || ''
  const codeHtml = question.code
  const { shortAnswer, longAnswer, code } = useMemo(
    () => ({
      shortAnswer: toPlainText(shortAnswerHtml),
      longAnswer: toPlainText(longAnswerHtml),
      code: codeHtml ? toPlainText(codeHtml) : '',
    }),
    [shortAnswerHtml, longAnswerHtml, codeHtml],
  )
  return (
    <>
      <section className={`${surfaceStyles.card} ${styles.answer}`}>
        <h2>Краткий ответ</h2>
        <p>{shortAnswer}</p>
      </section>
      <section className={`${surfaceStyles.card} ${styles.answer}`}>
        <h2>Развёрнутый ответ</h2>
        {codeHtml && <pre className={styles.code}>{code}</pre>}
        {longAnswer ? (
          <div id={answerId} className={expanded ? styles.fullAnswer : styles.clampedAnswer}>
            <p>{longAnswer}</p>
          </div>
        ) : (
          <p>Развёрнутый ответ пока не добавлен.</p>
        )}
        {longAnswer.length > 500 && (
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
