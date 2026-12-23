import { Outlet } from 'react-router-dom'
import { Header } from '../../widgets/header'
import { Footer } from '../../widgets/footer'
import styles from './MainLayout.module.scss'

export function MainLayout() {
  return (
    <div className={styles.layout}>
      <Header />
      <div className={styles.content}>
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}
