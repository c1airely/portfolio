import { useState } from 'react'
import { navLinks } from '../../data/content.js'
import arrow from '../../assets/mobile-arrow.svg'
import './Nav.css'

function Nav({ layout }) {
  const [menuOpen, setMenuOpen] = useState(false)

  if (layout === 'mobile') {
    return (
      <nav className="nav nav--mobile" aria-label="Primary navigation">
        <a className="nav__brand nav__brand--mobile" href="#top" aria-label="Claire Li, home">
          <span className="nav__logo-placeholder" aria-hidden="true" />
          <span>claire li</span>
        </a>
        <button
          className={`nav__menu-button ${menuOpen ? 'is-open' : ''}`}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="sr-only">Toggle navigation menu</span>
          <img src={arrow} alt="" aria-hidden="true" />
        </button>
        <div id="mobile-menu" className={`nav__mobile-menu ${menuOpen ? 'is-open' : ''}`}>
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    )
  }

  return (
    <nav className="nav nav--desktop" aria-label="Primary navigation">
      <a className="nav__brand" href="#top" aria-label="Claire Li, home">
        <span className="nav__logo-placeholder" aria-hidden="true" />
        <span>claire li</span>
      </a>
      <div className="nav__links">
        {navLinks.map((link) => (
          <a key={link.label} href={link.href}>
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  )
}

export default Nav
