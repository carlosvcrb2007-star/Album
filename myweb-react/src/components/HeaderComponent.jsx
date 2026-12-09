import { useState } from 'react'
import './HeaderComponent.css'

const navigation = [
  { label: 'Inicio', href: '#home' },
  { label: 'Sobre mí', href: '#about' },
  { label: 'Proyectos', href: '#projects' },
  { label: 'Contacto', href: '#contact' },
]

function HeaderComponent() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <a className="brand" href="#home" onClick={closeMenu} aria-label="Carlos, inicio">
        c<span>.</span>
      </a>
      <button
        className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
        type="button"
        aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((isOpen) => !isOpen)}
      >
        <span />
        <span />
      </button>
      <nav
        className={`site-nav${menuOpen ? ' is-open' : ''}`}
        id="primary-navigation"
        aria-label="Navegación principal"
      >
        {navigation.map((item, index) => (
          <a
            className={index === 0 ? 'nav-link nav-link-home' : 'nav-link'}
            href={item.href}
            key={item.href}
            onClick={closeMenu}
          >
            {item.label}
          </a>
        ))}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>
          Hablemos <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  )
}

export default HeaderComponent
