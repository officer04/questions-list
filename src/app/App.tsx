import { AppRouter } from './router/AppRouter'
import { Notifications } from './providers/notifications/Notifications'

export function App() {
  return (
    <>
      <AppRouter />
      <Notifications />
    </>
  )
}
