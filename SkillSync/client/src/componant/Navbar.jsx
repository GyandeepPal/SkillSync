
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logo from '../assets/SkillSync Education Logo copy.png'
import './Navbar.css'

const Navbar = ({ onLoginClick }) => {
    const [menuOpen, setMenuOpen] = useState(false)
    const navigate = useNavigate()

    const closeMenu = () => setMenuOpen(false)

    const handleLoginClick = () => {
        closeMenu()
        onLoginClick()
    }

    const handleSectionClick = (id) => {
        closeMenu()

        if (window.location.pathname !== '/') {
            navigate('/')

            setTimeout(() => {
                document.getElementById(id)?.scrollIntoView({
                    behavior: 'smooth'
                })
            }, 300)
        } else {
            document.getElementById(id)?.scrollIntoView({
                behavior: 'smooth'
            })
        }
    }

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
                    <button
                        className="nav-anchor"
                        onClick={() => handleSectionClick('projects')}
                    >
                        Projects
                    </button>
                </li>

                <li>
                    <button
                        className="nav-anchor"
                        onClick={() => handleSectionClick('about')}
                    >
                        About Us
                    </button>
                </li>

                <li>
                    <Link to="/requests" onClick={closeMenu}>Requests</Link>
                </li>

                <li className="mobile-auth">
                    <button className="mobile-login" onClick={handleLoginClick}>
                        Login
                    </button>
                </li>

                <li className="mobile-auth">
                    <Link to="/signup" className="mobile-signup" onClick={closeMenu}>
                        Sign Up
                    </Link>
                </li>
            </ul>

            <div className="auth-buttons">
                <button className="nav-login" onClick={handleLoginClick}>
                    Login
                </button>

                <Link to="/signup" className="nav-sign">
                    Sign Up
                </Link>
            </div>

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
