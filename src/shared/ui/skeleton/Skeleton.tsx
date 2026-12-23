import type { SkeletonProps } from './types'
import styles from './Skeleton.module.scss'

export function Skeleton({ width = '100%', height = 16, className = '' }: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      className={styles.skeleton + ' ' + className}
      style={{ width, height }}
    />
  )
}
