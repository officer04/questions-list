import { Button } from '../button'
import type { WarningProps } from './types'
import styles from './Warning.module.scss'

export function Warning({ message, onClose }: WarningProps) {
  return (
    <div className={styles.warning} role="alert">
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3 2 21h20L12 3Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M12 9v5m0 3v.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <div className={styles.content}>
        <strong>Ошибка запроса</strong>
        <p>{message}</p>
      </div>
      <Button
        className={styles.close}
        variant="ghost"
        onClick={onClose}
        aria-label="Закрыть уведомление"
      >
        ×
      </Button>
    </div>
  )
}
