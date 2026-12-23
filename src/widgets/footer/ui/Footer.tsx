import styles from './Footer.module.scss'

function Footer() {
  return (
    <footer className={styles.siteFooter}>
      <div className={styles.footerInner}>
        <div className={styles.footerIntro}>
          <a className={styles.footerBrand} href="#top">
            Yeahub
          </a>
          <p className={styles.footerTagline}>Выбери, каким будет IT завтра, вместе с нами</p>
          <p className={styles.footerDescription}>
            YeaHub — это полностью открытый проект, призванный объединить и улучшить IT-сферу. Наш
            исходный код доступен для просмотра на GitHub. Дизайн проекта также открыт для
            ознакомления в Figma.
          </p>
        </div>
        <div className={styles.footerBottom}>
          <div className={styles.copyright}>
            © 2024 YeaHub <a href="#documents">Документы</a>
          </div>
          <p className={styles.socialText}>Ищите нас и в других соцсетях @yeahub_it</p>
          <div className={styles.socials}>
            <a href="#figma" aria-label="Figma">
              ✣
            </a>
            <a href="#telegram" aria-label="Telegram">
              ➤
            </a>
            <a href="#youtube" aria-label="YouTube">
              ▶
            </a>
            <a href="#tiktok" aria-label="TikTok">
              ♪
            </a>
            <a href="#github" aria-label="GitHub">
              ◉
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export { Footer }
