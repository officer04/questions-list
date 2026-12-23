import type { KeyboardEvent, MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import styles from './Header.module.scss'

function BrandMark() {
  return (
    <span className={styles.brandMark} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M12 18V8m0 4C8.8 12 7 10.2 7 7c3.2 0 5 1.8 5 5Zm0-1c0-3.1 1.8-4.9 5-4.9 0 3.1-1.8 4.9-5 4.9Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M9 19h6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    </span>
  )
}

function Chevron() {
  return (
    <svg className={styles.chevron} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="m3 6 5 5 5-5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function closeOnEscape(event: KeyboardEvent<HTMLDetailsElement>) {
  if (event.key === 'Escape') {
    event.currentTarget.open = false
    event.currentTarget.querySelector('summary')?.focus()
  }
}

function closeDisclosure(event: MouseEvent<HTMLAnchorElement>) {
  const details = event.currentTarget.closest('details')
  if (details) details.open = false
}

function Header() {
  return (
    <header className={styles.siteHeader}>
      <div className={styles.headerInner}>
        <Link className={styles.brand} to="/questions" aria-label="Yeahub — главная">
          <BrandMark />
          <span className={styles.brandName}>Yeahub</span>
        </Link>
        <details className={styles.preparation} onKeyDown={closeOnEscape}>
          <summary>
            Подготовка <Chevron />
          </summary>
          <nav className={styles.dropdown} aria-label="Подготовка">
            <Link to="/questions" onClick={closeDisclosure}>
              База вопросов
            </Link>
            <a href="#trainer" onClick={closeDisclosure}>
              Тренажёр
            </a>
            <a href="#materials" onClick={closeDisclosure}>
              Материалы
            </a>
            <a href="#skills" onClick={closeDisclosure}>
              Навыки (hh)
            </a>
          </nav>
        </details>
        <nav className={styles.mainNav} aria-label="Основная навигация">
          <Link className={styles.navCurrent} to="/questions">
            База вопросов
          </Link>
          <a href="#trainer">Тренажёр</a>
          <a href="#materials">Материалы</a>
          <a href="#skills">Навыки (hh)</a>
        </nav>
        <div className={styles.accountActions}>
          <a className={styles.loginLink} href="#login">
            Вход
          </a>
          <a className={styles.registerLink} href="#registration">
            Регистрация
          </a>
        </div>
        <details className={styles.mobileMenu} onKeyDown={closeOnEscape}>
          <summary aria-label="Меню">
            <span className={styles.burger} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </summary>
          <nav className={styles.dropdown} aria-label="Меню сайта">
            <Link to="/questions" onClick={closeDisclosure}>
              База вопросов
            </Link>
            <a href="#trainer" onClick={closeDisclosure}>
              Тренажёр
            </a>
            <a href="#materials" onClick={closeDisclosure}>
              Материалы
            </a>
            <a href="#skills" onClick={closeDisclosure}>
              Навыки (hh)
            </a>
            <a href="#login" onClick={closeDisclosure}>
              Вход
            </a>
            <a href="#registration" onClick={closeDisclosure}>
              Регистрация
            </a>
          </nav>
        </details>
      </div>
    </header>
  )
}

export { Header }
