import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import type { PublicQuestionDto } from '../api/types'
import { toPlainText } from '../lib/toPlainText'
import styles from './QuestionCard.module.scss'
export function QuestionCard({ question }: { question: PublicQuestionDto }) {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  return (
    <article className={styles.questionCard}>
      <div className={styles.questionToggle}>
        <span className={styles.questionDot} aria-hidden="true" />
        <Link className={styles.questionTitle} to={'/questions/' + question.id + location.search}>
          {question.title}
        </Link>
        <button
          className={styles.expand}
          aria-label={open ? 'Свернуть ответ' : 'Показать ответ'}
          aria-expanded={open}
          aria-controls={'answer-' + question.id}
          onClick={() => setOpen(!open)}
        >
          {open ? '⌃' : '⌄'}
        </button>
      </div>
      {open && (
        <div id={'answer-' + question.id} className={styles.questionContent}>
          <div className={styles.questionMeta}>
            <span className={styles.metaLabel}>
              Рейтинг: <b>{question.rate}</b>
            </span>
            <span className={styles.metaLabel}>
              Сложность: <b>{question.complexity}</b>
            </span>
          </div>
          {question.code && <pre className={styles.code}>{toPlainText(question.code)}</pre>}
          <p className={styles.answerText}>
            {toPlainText(question.shortAnswer || question.description || 'Ответ пока не добавлен.')}
          </p>
        </div>
      )}
    </article>
  )
}
