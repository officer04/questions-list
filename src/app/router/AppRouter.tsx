import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { PageErrorBoundary } from './PageErrorBoundary'
import { QuestionsPageSkeleton } from '../../pages/questions-list/skeleton'
import { QuestionDetailSkeleton } from '../../pages/question-detail/skeleton'
import { MainLayout } from '../layouts/MainLayout'
import styles from './AppRouter.module.scss'

const QuestionsListPage = lazy(() => import('../../pages/questions-list'))
const QuestionDetailPage = lazy(() => import('../../pages/question-detail'))

export function AppRouter() {
  const location = useLocation()
  return (
    <PageErrorBoundary key={location.pathname}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/questions" replace />} />
          <Route
            path="/questions"
            element={
              <Suspense fallback={<QuestionsPageSkeleton />}>
                <QuestionsListPage />
              </Suspense>
            }
          />
          <Route
            path="/questions/:questionId"
            element={
              <Suspense fallback={<QuestionDetailSkeleton />}>
                <QuestionDetailPage />
              </Suspense>
            }
          />
          <Route
            path="*"
            element={
              <main className={styles.notFound}>
                <h1>Страница не найдена</h1>
              </main>
            }
          />
        </Route>
      </Routes>
    </PageErrorBoundary>
  )
}
