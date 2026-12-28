import { QuestionMetrics } from '../question-metrics/QuestionMetrics'
import type { QuestionInfoProps } from './types'
import surfaceStyles from '../QuestionSurface.module.scss'
import styles from './QuestionInfo.module.scss'

export function QuestionInfo({ question }: QuestionInfoProps) {
  return (
    <section className={`${surfaceStyles.card} ${styles.info}`}>
      <h2>Уровень:</h2>
      <QuestionMetrics rate={question.rate} complexity={question.complexity} />
      {question.questionSkills?.length > 0 && (
        <>
          <h2>Навыки:</h2>
          <div className={styles.tags}>
            {question.questionSkills.map((skill) => (
              <span key={skill.id}>{skill.title}</span>
            ))}
          </div>
        </>
      )}
      {question.keywords?.length > 0 && (
        <>
          <h2>Ключевые слова:</h2>
          <div className={styles.keywords}>
            {question.keywords.map((keyword) => (
              <span key={keyword}>#{keyword}</span>
            ))}
          </div>
        </>
      )}
      {question.createdBy?.username && (
        <p className={styles.author}>
          Автор: <strong>{question.createdBy.username}</strong>
        </p>
      )}
    </section>
  )
}
