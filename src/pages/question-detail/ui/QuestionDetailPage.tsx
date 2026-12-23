import { Link, useParams, useLocation } from 'react-router-dom'
import styles from './QuestionDetailPage.module.scss'

function QuestionDetailPage() {
  const { questionId } = useParams()
  const location = useLocation()
  return (
    <main className={styles.questionsLayout}>
      <section className={styles.questionsPanel}>
        <Link to={'/questions' + location.search}>← К списку вопросов</Link>
        <h1>Вопрос №{questionId}</h1>
        <p>Здесь будут подробности вопроса после подключения API.</p>
      </section>
    </main>
  )
}

export default QuestionDetailPage
