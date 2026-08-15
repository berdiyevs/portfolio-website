import { useI18n } from '../../../shared/lib/i18n'
import './Footer.css'

export function Footer() {
  const { t } = useI18n()

  return (
    <footer id="contact" className="footer">
      <h2 className="footer-title">
        {t.footer.title.map((line, i) => (
          <span key={line}>
            {line}
            {i < t.footer.title.length - 1 && <br />}
          </span>
        ))}
      </h2>
      <div className="footer-links">
        <a href="mailto:hello@berdiyevs.uz">hello@berdiyevs.uz</a>
        <a href="https://github.com/berdiyevs">github.com/berdiyevs</a>
        <a href="https://linkedin.com/in/sarvarbekberdiyev">linkedin.com/in/sarvarbekberdiyev</a>
        <a href="tel:+998905728959">+998(90)572-89-59</a>
      </div>
      <p className="footer-note">© 2026 Sarvarbek Berdiyev</p>
    </footer>
  )
}
