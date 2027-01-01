
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/SkillSync.png'
import './Navbar.css'

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false)

    const closeMenu = () => {
        setMenuOpen(false)
    }

    return (
        <nav className="navbar">

            {/* LOGO */}
            <Link to="/" className="navbar-logo" onClick={closeMenu}>
                <img src={logo} alt="SkillSync Logo" className="logo" />
            </Link>

            {/* NAVIGATION LINKS */}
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

                <li>
                    <Link to="/requests" onClick={closeMenu}>Requests</Link>
                </li>

            </ul>

            {/* AUTH BUTTONS */}
            <div className="auth-buttons">

                <Link to="/login" className="nav-login" onClick={closeMenu}>
                    Login
                </Link>

                <Link to="/signup" className="nav-sign" onClick={closeMenu}>
                    Sign Up
                </Link>

            </div>

            {/* MOBILE MENU */}
            <button
                className="menu-btn"
                onClick={() => setMenuOpen(prev => !prev)}
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                type="button"
            >
                {menuOpen ? '✕' : '☰'}
            </button>

        </nav>
    )
}

export default Navbar
