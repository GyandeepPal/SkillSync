
import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logo from '../assets/SkillSync.png'
import './Navbar.css'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo" onClick={closeMenu}>
        <img src={logo} alt="SkillSync Logo" className="logo" />
      </Link>

      <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
        <li>
          <Link to="/" onClick={closeMenu}>Home</Link>
        </li>
        <li>
          <Link to="/explore" onClick={closeMenu}>Explore</Link>
        </li>
        <li>
          <Link to="/#projects" onClick={closeMenu}>Projects</Link>
        </li>
        <li>
          <Link to="/#about" onClick={closeMenu}>About Us</Link>
        </li>
      </ul>

      <div className="auth-buttons">
        <Link to="/login" className="nav-login" onClick={closeMenu}>
          Login
        </Link>

        <Link to="/signup" className="nav-sign" onClick={closeMenu}>
          Sign Up
        </Link>
      </div>

      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
      >
        {menuOpen ? '✕' : '☰'}
      </button>
    </nav>
  )
}

export default Navbar
