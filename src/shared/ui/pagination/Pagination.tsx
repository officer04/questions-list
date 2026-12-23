import styles from './Pagination.module.scss'
import { Button } from '../button'

export type PaginationProps = {
  page: number
  totalPages: number
  onChange: (page: number) => void
  'aria-label'?: string
}

export function Pagination({
  page,
  totalPages,
  onChange,
  'aria-label': ariaLabel = 'Пагинация',
}: PaginationProps) {
  if (totalPages <= 1) return null
  const pages = [...new Set([1, ...Array.from({ length: 5 }, (_, i) => page - 2 + i), totalPages])]
    .filter((p) => p > 0 && p <= totalPages)
    .sort((a, b) => a - b)
  return (
    <nav className={styles.pagination} aria-label={ariaLabel}>
      <Button
        variant="ghost"
        className={styles.pageArrow}
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        aria-label="Предыдущая страница"
      >
        ‹
      </Button>
      {pages.map((p, i) => (
        <span key={p}>
          {i > 0 && p - pages[i - 1] > 1 && <span aria-hidden="true">…</span>}
          <Button
            variant="ghost"
            className={styles.pageNumber + (p === page ? ' ' + styles.isCurrent : '')}
            aria-current={p === page ? 'page' : undefined}
            onClick={() => onChange(p)}
          >
            {p}
          </Button>
        </span>
      ))}
      <Button
        variant="ghost"
        className={styles.pageArrow}
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
        aria-label="Следующая страница"
      >
        ›
      </Button>
    </nav>
  )
}
