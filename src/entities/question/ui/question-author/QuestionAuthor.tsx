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
