
import React, { useState } from 'react'
import logo from '../assets/SkillSync.png'
import { Link } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav>
      <img src={logo} alt="SkillSync Logo" className="logo" />

      <ul className={menuOpen ? 'nav-links active' : 'nav-links'}>
        <li>Home</li>
        <li>Explore</li>
        <li>Projects</li>
        <li>About Us</li>
      </ul>

      <div className="auth-buttons">
        <Link to="/login" className="nav-login">
          Login
        </Link>

        <Link to="/signup" className="nav-sign">
          Sign Up
        </Link>
      </div>

      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>
    </nav>
  )
}

export default Navbar
