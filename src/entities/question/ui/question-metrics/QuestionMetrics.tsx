import type { QuestionMetricsProps } from './types'
import styles from './QuestionMetrics.module.scss'

export function QuestionMetrics({
  rate,
  complexity,
  variant = 'default',
  className,
}: QuestionMetricsProps) {
  const metrics =
    variant === 'compact'
      ? [
          { title: 'Рейтинг', value: rate },
          { title: 'Сложность', value: complexity },
        ]
      : [
          { title: 'Сложность', value: complexity },
          { title: 'Рейтинг', value: rate },
        ]
  return (
    <div
      className={[styles.metrics, variant === 'compact' ? styles.compact : '', className]
        .filter(Boolean)
        .join(' ')}
    >
      {metrics.map(({ title, value }) => (
        <span key={title}>
          {title}: <b>{value}</b>
        </span>
      ))}
    </div>
  )
}
