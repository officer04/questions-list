import { useState } from 'react'
import { Button } from '../../../shared/ui/button'
import { Pagination } from '../../../shared/ui/pagination'
import styles from './QuestionFilters.module.scss'
import type { OptionGroupProps } from './types'
export function OptionGroup({
  options,
  selected,
  onSelect,
  page,
  totalPages,
  onPageChange,
  label,
}: OptionGroupProps) {
  const [expanded, setExpanded] = useState(false)
  return (
    <>
      {(expanded ? options : options.slice(0, 6)).map((option) => (
        <Button
          key={option.id}
          type="button"
          className={
            styles.filterChip + (selected.includes(option.id) ? ' ' + styles.isSelected : '')
          }
          aria-pressed={selected.includes(option.id)}
          onClick={() => onSelect(option.id)}
        >
          {option.title}
        </Button>
      ))}
      {options.length > 6 && (
        <Button className={styles.showMore} variant="ghost" onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Свернуть' : 'Показать все на странице'}
        </Button>
      )}
      <div className={styles.optionsPagination}>
        <Pagination
          page={page}
          totalPages={totalPages}
          onChange={onPageChange}
          aria-label={label}
        />
      </div>
    </>
  )
}
