import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import './header.css'
import burger from '../assets/burger.svg'
import cancel from '../assets/cancel.svg'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
  document.body.style.overflow = menuOpen ? 'hidden' : ''

  return () => {
    document.body.style.overflow = ''
  }
}, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <NavLink to="/" className="site-logo" onClick={closeMenu}>
        AKVANI
      </NavLink>

      <button
        className="burger-button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
      >
        <img style={{paddingRight: '10px'}} src={menuOpen ? cancel : burger} alt="" />
      </button>

      <nav className={`main-nav ${menuOpen ? 'nav-open' : ''}`}>
        <NavLink to="/" onClick={closeMenu}>HOME</NavLink>
        <NavLink to="/artists" onClick={closeMenu}>ARTISTS</NavLink>
        <NavLink to="/past" onClick={closeMenu}>PAST</NavLink>

        {/* <NavLink to="/projects" onClick={closeMenu}>PROJECTS</NavLink> */}
        <NavLink to="/apply" onClick={closeMenu}>APPLY</NavLink>

        <NavLink to="/about" onClick={closeMenu}>ABOUT</NavLink>

      </nav>
    </header>
  )
}

export default Header