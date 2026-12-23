import { QuestionCard, useGetPublicQuestionsQuery } from '../../../entities/question'
import { useQuestionFilters } from '../../../features/filter-questions'
import { QuestionFiltersPanel } from '../../../widgets/question-filters-panel'
import { Pagination } from '../../../shared/ui/pagination'
import { QuestionListSkeleton } from './QuestionsSkeleton'
import styles from './QuestionsListPage.module.scss'
import { Button } from '../../../shared/ui/button'
export default function QuestionsListPage() {
  const filters = useQuestionFilters()
  const { currentData, isFetching, isError, refetch } = useGetPublicQuestionsQuery(filters.query)
  const totalPages = currentData ? Math.max(1, Math.ceil(currentData.total / currentData.limit)) : 1
  return (
    <div className={styles.questionsPage}>
      <main className={styles.questionsLayout}>
        <section
          className={styles.questionsPanel}
          aria-labelledby="questions-heading"
          aria-busy={isFetching}
        >
          <h1 id="questions-heading">Вопросы для собеседования</h1>
          {isError ? (
            <div role="alert">
              <p>Не удалось загрузить вопросы. Попробуйте ещё раз.</p>
              <Button onClick={() => refetch()}>Повторить</Button>
            </div>
          ) : !currentData ? (
            <QuestionListSkeleton />
          ) : (
            <>
              <p className={styles.count} role="status">
                Найдено вопросов: {currentData.total}
                {isFetching ? ' · Обновляем…' : ''}
              </p>
              {filters.page > totalPages ? (
                <div>
                  <p>Такой страницы больше нет.</p>
                  <Button onClick={() => filters.update('page', String(totalPages), true)}>
                    Перейти на последнюю страницу
                  </Button>
                </div>
              ) : currentData.data.length === 0 ? (
                <div>
                  <p>По вашему запросу ничего не найдено.</p>
                  <Button onClick={filters.reset}>Сбросить фильтры</Button>
                </div>
              ) : (
                <div className={styles.questionList}>
                  {currentData.data.map((question) => (
                    <QuestionCard key={question.id} question={question} />
                  ))}
                </div>
              )}
              <Pagination
                aria-label="Страницы списка вопросов"
                page={Math.min(filters.page, totalPages)}
                totalPages={totalPages}
                onChange={(page) => filters.update('page', String(page))}
              />
            </>
          )}
        </section>
        <QuestionFiltersPanel filters={filters} />
      </main>
    </div>
  )
}
