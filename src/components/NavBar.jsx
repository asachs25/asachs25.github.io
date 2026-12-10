import { useState } from 'react'
import site from '../data/site.json'
import useActiveSection from '../hooks/useActiveSection.js'
import useTheme from '../hooks/useTheme.js'
import { MoonIcon, SunIcon } from './Icons.jsx'

export default function NavBar({ sections }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const activeId = useActiveSection(sections.map((s) => s.id))
  const { theme, toggleTheme } = useTheme()

  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  return (
    <header>
      <nav className="navbar navbar-expand-md fixed-top site-nav" aria-label="Main">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#home" onClick={() => setMenuOpen(false)}>
            {site.name}
          </a>

          <div className="d-flex align-items-center gap-2 order-md-last">
            <button
              type="button"
              className="btn icon-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${nextTheme} mode`}
              title={`Switch to ${nextTheme} mode`}
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>

            {/* Mobile menu button. We toggle Bootstrap's "show" class ourselves, so no Bootstrap JS is needed. */}
            <button
              type="button"
              className="navbar-toggler"
              aria-controls="main-menu"
              aria-expanded={menuOpen}
              aria-label="Toggle navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="navbar-toggler-icon" />
            </button>
          </div>

          <div id="main-menu" className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
            <ul className="navbar-nav ms-auto">
              {sections.map((section) => (
                <li className="nav-item" key={section.id}>
                  <a
                    className={`nav-link ${activeId === section.id ? 'active' : ''}`}
                    aria-current={activeId === section.id ? 'location' : undefined}
                    href={`#${section.id}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}
