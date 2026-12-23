import { QuestionCard, useGetPublicQuestionsQuery } from '../../../entities/question'
import { useQuestionFilters } from '../model/use-question-filters'
import { FilterPanel } from './FilterPanel'
import { Pagination } from './Pagination'
import { QuestionListSkeleton } from './QuestionsSkeleton'
import styles from './QuestionsListPage.module.scss'
export default function QuestionsListPage() {
  const filters = useQuestionFilters()
  const { currentData, data, isFetching, isError, refetch } = useGetPublicQuestionsQuery(
    filters.query,
  )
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
              <button onClick={() => refetch()}>Повторить</button>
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
                  <button onClick={() => filters.update('page', String(totalPages), true)}>
                    Перейти на последнюю страницу
                  </button>
                </div>
              ) : currentData.data.length === 0 ? (
                <div>
                  <p>По вашему запросу ничего не найдено.</p>
                  <button onClick={filters.reset}>Сбросить фильтры</button>
                </div>
              ) : (
                <div className={styles.questionList}>
                  {currentData.data.map((question) => (
                    <QuestionCard key={question.id} question={question} />
                  ))}
                </div>
              )}
              <Pagination
                page={Math.min(filters.page, totalPages)}
                totalPages={totalPages}
                onChange={(page) => filters.update('page', String(page))}
              />
            </>
          )}
        </section>
        <FilterPanel
          filters={filters}
          questions={data?.data ?? []}
          isLoading={!data && isFetching}
        />
      </main>
    </div>
  )
}
