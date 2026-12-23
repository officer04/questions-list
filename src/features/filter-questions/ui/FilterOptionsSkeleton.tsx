import { Skeleton } from '../../../shared/ui/skeleton'
import styles from './FilterOptionsSkeleton.module.scss'
export function FilterOptionsSkeleton() {
  return (
    <div role="status" aria-label="Загрузка фильтров" className={styles.groups}>
      {[1, 2].map((id) => (
        <div key={id} className={styles.group}>
          <Skeleton width={90} height={10} />
          <div className={styles.chips}>
            {[80, 110, 90, 65, 60, 100].map((width, index) => (
              <Skeleton key={index} width={width} height={42} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
