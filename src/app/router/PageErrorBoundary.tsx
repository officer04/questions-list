import { ErrorBoundary } from 'react-error-boundary'
import { Button } from '../../shared/ui/button'
import type { PageErrorBoundaryProps } from './types'
import styles from './AppRouter.module.scss'

export function PageErrorBoundary({ children }: PageErrorBoundaryProps) {
  return (
    <ErrorBoundary
      fallback={
        <main className={styles.notFound} role="alert">
          <h1>Не удалось открыть страницу</h1>
          <p>Возможно, соединение прервалось или приложение было обновлено.</p>
          <Button onClick={() => window.location.reload()}>Обновить страницу</Button>
        </main>
      }
    >
      {children}
    </ErrorBoundary>
  )
}
