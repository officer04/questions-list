import { Component } from 'react'
import { Button } from '../../shared/ui/button'
import type { PageErrorBoundaryProps, PageErrorBoundaryState } from './types'
import styles from './AppRouter.module.scss'

// React Error Boundary требует классового компонента.
export class PageErrorBoundary extends Component<PageErrorBoundaryProps, PageErrorBoundaryState> {
  state: PageErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): PageErrorBoundaryState {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className={styles.notFound} role="alert">
          <h1>Не удалось открыть страницу</h1>
          <p>Возможно, соединение прервалось или приложение было обновлено.</p>
          <Button onClick={() => window.location.reload()}>Обновить страницу</Button>
        </main>
      )
    }
    return this.props.children
  }
}
