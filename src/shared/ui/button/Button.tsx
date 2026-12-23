import type { ButtonProps } from './types'
import styles from './Button.module.scss'

export function Button({
  className,
  variant = 'secondary',
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  const classes = [styles.button, styles[variant], className].filter(Boolean).join(' ')

  return (
    <button className={classes} type={type} {...props}>
      {children}
    </button>
  )
}
