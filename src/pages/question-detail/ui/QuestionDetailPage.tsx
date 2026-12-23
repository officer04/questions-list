import { Button } from '../../../shared/ui/button'
import { useState } from 'react'
import { skipToken } from '@reduxjs/toolkit/query'
import { Link, useLocation, useParams } from 'react-router-dom'
import { useQuestionFilters } from '../../../features/filter-questions'
import { useQuestionNavigation } from '../model/use-question-navigation'
import { toPlainText, useGetPublicQuestionByIdQuery } from '../../../entities/question'
import { QuestionDetailSkeleton } from './QuestionDetailSkeleton'
import styles from './QuestionDetailPage.module.scss'

function QuestionDetailPage() {
  const { questionId } = useParams()
  const location = useLocation()
  const filters = useQuestionFilters(10)
  const [answerExpanded, setAnswerExpanded] = useState(false)
  const id = Number(questionId)
  const validId = Number.isSafeInteger(id) && id > 0
  const {
    currentData: question,
    isLoading,
    isError,
    error,
  } = useGetPublicQuestionByIdQuery(validId ? id : skipToken)
  const { previousId, nextId, canLoadPrevious, canLoadNext, goToPage, isNavigating } =
    useQuestionNavigation({ id, validId, query: filters.query, search: location.search })
  const listUrl = '/questions' + location.search
  const answer = question ? toPlainText(question.longAnswer || question.shortAnswer || '') : ''

  if (!validId) {
    return (
      <main className={styles.questionsLayout}>
        <div className={styles.stateCard}>
          Некорректный номер вопроса. <Link to={listUrl}>К списку вопросов</Link>
        </div>
      </main>
    )
  }

  if (isLoading || (!question && !isError)) return <QuestionDetailSkeleton />

  if (isError || !question) {
    const notFound = error && 'status' in error && error.status === 404
    return (
      <main className={styles.questionsLayout}>
        <div className={styles.stateCard} role={notFound ? undefined : 'alert'}>
          <h1>{notFound ? 'Вопрос не найден' : 'Не удалось загрузить вопрос'}</h1>
          <p>
            {notFound
              ? 'Возможно, он был удалён или недоступен.'
              : 'Данные вопроса временно недоступны.'}
          </p>
          <Link to={listUrl}>К списку вопросов</Link>
        </div>
      </main>
    )
  }

  return (
    <main className={styles.page}>
      <Link className={styles.back} to={listUrl}>
        ‹ &nbsp;Назад
      </Link>
      <div className={styles.questionsLayout}>
        <div className={styles.mainColumn}>
          <section className={`${styles.card} ${styles.hero}`} aria-labelledby="question-title">
            <div className={styles.imageWrap}>
              {question.imageSrc ? (
                <img src={question.imageSrc} alt="" />
              ) : (
                <span aria-hidden="true">?</span>
              )}
            </div>
            <div>
              <h1 id="question-title">{question.title}</h1>
              {question.description && <p>{toPlainText(question.description)}</p>}
            </div>
          </section>

          <nav className={`${styles.card} ${styles.adjacent}`} aria-label="Соседние вопросы">
            {previousId ? (
              <Link to={'/questions/' + previousId + location.search}>‹ &nbsp;Предыдущий</Link>
            ) : canLoadPrevious ? (
              <Button variant="ghost" disabled={isNavigating} onClick={() => goToPage(-1)}>
                ‹ Предыдущий
              </Button>
            ) : (
              <span aria-disabled="true">‹ &nbsp;Предыдущий</span>
            )}
            {nextId ? (
              <Link to={'/questions/' + nextId + location.search}>Следующий &nbsp;›</Link>
            ) : canLoadNext ? (
              <Button variant="ghost" disabled={isNavigating} onClick={() => goToPage(1)}>
                Следующий ›
              </Button>
            ) : (
              <span aria-disabled="true">Следующий &nbsp;›</span>
            )}
          </nav>

          <section className={`${styles.card} ${styles.answerCard}`}>
            <h2>Краткий ответ</h2>
            <p>
              {toPlainText(
                question.shortAnswer || question.description || 'Краткий ответ пока не добавлен.',
              )}
            </p>
          </section>

          <section className={`${styles.card} ${styles.answerCard}`}>
            <h2>Развёрнутый ответ</h2>
            {question.code && <pre className={styles.code}>{toPlainText(question.code)}</pre>}
            {answer ? (
              <div className={answerExpanded ? styles.fullAnswer : styles.clampedAnswer}>
                <p>{answer}</p>
              </div>
            ) : (
              <p>Развёрнутый ответ пока не добавлен.</p>
            )}
            {answer.length > 500 && (
              <Button
                variant="ghost"
                className={styles.expand}
                type="button"
                aria-expanded={answerExpanded}
                onClick={() => setAnswerExpanded(!answerExpanded)}
              >
                {answerExpanded ? 'Свернуть' : 'Развернуть'} {answerExpanded ? '⌃' : '⌄'}
              </Button>
            )}
          </section>
        </div>

        <aside className={styles.sideColumn} aria-label="Информация о вопросе">
          <section className={`${styles.card} ${styles.infoCard}`}>
            <h2>Уровень:</h2>
            <div className={styles.badges}>
              <span>
                Сложность: <b>{question.complexity}</b>
              </span>
              <span>
                Рейтинг: <b>{question.rate}</b>
              </span>
            </div>
            {question.questionSkills?.length > 0 && (
              <>
                <h2>Навыки:</h2>
                <div className={styles.tags}>
                  {question.questionSkills.map((skill) => (
                    <span key={skill.id}>{skill.title}</span>
                  ))}
                </div>
              </>
            )}
            {question.keywords?.length > 0 && (
              <>
                <h2>Ключевые слова:</h2>
                <div className={styles.keywords}>
                  {question.keywords.map((keyword) => (
                    <span key={keyword}>#{keyword}</span>
                  ))}
                </div>
              </>
            )}
            {question.createdBy?.username && (
              <p className={styles.author}>
                Автор: <strong>{question.createdBy.username}</strong>
              </p>
            )}
          </section>
          {question.createdBy?.username && (
            <section className={`${styles.card} ${styles.authorCard}`} aria-label="Автор вопроса">
              <span className={styles.authorAvatar} aria-hidden="true">
                {question.createdBy.username.charAt(0).toUpperCase()}
              </span>
              <div>
                <strong>{question.createdBy.username}</strong>
                <p>Автор вопроса</p>
              </div>
            </section>
          )}
        </aside>
      </div>
    </main>
  )
}

export default QuestionDetailPage
