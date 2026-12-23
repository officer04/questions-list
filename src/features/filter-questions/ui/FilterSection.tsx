import styles from './QuestionFilters.module.scss'
import type { FilterSectionProps } from './types'
export function FilterSection({ title, children }: FilterSectionProps) {
  return (
    <section className={styles.filterSection}>
      <h3>{title}</h3>
      <div className={styles.filterOptions}>{children}</div>
    </section>
  )
}
