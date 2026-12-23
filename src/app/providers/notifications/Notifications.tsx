import { Warning } from '../../../shared/ui/warning'
import { useAppDispatch, useAppSelector } from '../hooks'
import { dismissWarning } from './notifications-slice'
import { selectNotifications } from './selectors'
import styles from './Notifications.module.scss'

export function Notifications() {
  const notifications = useAppSelector(selectNotifications)
  const dispatch = useAppDispatch()

  return (
    <div className={styles.notifications} aria-label="Уведомления">
      {notifications.map(({ id, message }) => (
        <Warning key={id} message={message} onClose={() => dispatch(dismissWarning(id))} />
      ))}
    </div>
  )
}
