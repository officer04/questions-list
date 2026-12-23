import { Skeleton } from '../../../../shared/ui/skeleton'
import type { QuestionAuthorProps } from './types'
import surfaceStyles from '../QuestionSurface.module.scss'
import styles from './QuestionAuthor.module.scss'

export function QuestionAuthor({ username }: QuestionAuthorProps) {
  return (
    <section className={`${surfaceStyles.card} ${styles.authorCard}`} aria-label="Автор вопроса">
      <span className={styles.avatar} aria-hidden="true">
        {username.charAt(0).toUpperCase()}
      </span>
      <div>
        <strong>{username}</strong>
        <p>Автор вопроса</p>
      </div>
    </section>
  )
}

export function QuestionAuthorSkeleton() {
  return (
    <section className={`${surfaceStyles.card} ${styles.authorCard}`}>
      <Skeleton width={28} height={28} />
      <Skeleton width={100} height={14} />
    </section>
  )
}
