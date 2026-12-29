import { footerLinks } from '../../data/content.js'
import './Footer.css'

function Footer({ layout }) {
  if (layout === 'mobile') {
    return (
      <footer className="footer footer--mobile">
        <a className="footer__brand footer__brand--mobile" href="#top">
          <span className="footer__logo-placeholder" aria-hidden="true" />
          <span>claire li</span>
        </a>
        <div className="footer__links footer__links--mobile">
          {footerLinks.map((link) => (
            <a key={link.label} href={link.href}>{link.label}</a>
          ))}
        </div>
      </footer>
    )
  }

  return (
    <footer className="footer footer--desktop">
      <div className="footer__top">
        <a className="footer__brand" href="#top">
          <span className="footer__logo-placeholder" aria-hidden="true" />
          <span>claire li</span>
        </a>
        <div className="footer__links">
          {footerLinks.map((link) => (
            <a key={link.label} href={link.href}>{link.label}</a>
          ))}
        </div>
      </div>
      <div className="footer__placeholder" aria-hidden="true" />
    </footer>
  )
}

export default Footer
