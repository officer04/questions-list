import type { InputProps } from './types'
import styles from './Input.module.scss'

export function Input({ className, ...props }: InputProps) {
  const classes = [styles.input, className].filter(Boolean).join(' ')

  return <input className={classes} {...props} />
}
