import { Button } from '../../../shared/ui/button'
import { skipToken } from '@reduxjs/toolkit/query'
import { Link, useLocation, useParams } from 'react-router-dom'
import { useQuestionFilters } from '../../../features/filter-questions'
import { useQuestionNavigation } from '../model/use-question-navigation'
import {
  QuestionOverview,
  QuestionAnswers,
  QuestionInfo,
  QuestionAuthor,
  useGetPublicQuestionByIdQuery,
} from '../../../entities/question'
import { QuestionDetailSkeleton } from './QuestionDetailSkeleton'
import styles from './QuestionDetailPage.module.scss'

function QuestionDetailPage() {
  const { questionId } = useParams()
  const location = useLocation()
  const filters = useQuestionFilters(10)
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
          <QuestionOverview question={question} />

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

          <QuestionAnswers key={question.id} question={question} />
        </div>

        <aside className={styles.sideColumn} aria-label="Информация о вопросе">
          <QuestionInfo question={question} />
          {question.createdBy?.username && (
            <QuestionAuthor username={question.createdBy.username} />
          )}
        </aside>
      </div>
    </main>
  )
}

export default QuestionDetailPage
