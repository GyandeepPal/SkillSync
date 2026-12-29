import React from 'react'
import './Footer.css'
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa'

const Footer = () => {
    return (
        <footer className="Footer">

            <div className="Footer-container">

                <div className="Footer-about">
                    <h2>Skill<span>Sync</span></h2>
                    <p>
                        Connect with talented students, build amazing
                        projects and turn your ideas into reality.
                    </p>
                </div>

                <div className="Footer-links">
                    <h3>Quick Links</h3>
                    <ul>
                        <li>Home</li>
                        <li>Explore</li>
                        <li>Projects</li>
                        <li>About</li>
                    </ul>
                </div>

                <div className="Footer-links">
                    <h3>Explore</h3>
                    <ul>
                        <li>Find Teammates</li>
                        <li>Create Projects</li>
                        <li>Open Source</li>
                        <li>Community</li>
                    </ul>
                </div>

                <div className="Footer-social">
                    <h3>Connect With Us</h3>
                    <div className="social-icons">
                        <a href="https://github.com" target="_blank" rel="noreferrer"><FaGithub /></a>
                        <a href="https://linkedin.com" target="_blank" rel="noreferrer"><FaLinkedin /></a>
                        <a href="https://instagram.com" target="_blank" rel="noreferrer"><FaInstagram /></a>
                    </div>
                </div>

            </div>

            <div className="Footer-bottom">
                <p>© 2026 SkillSync. All Rights Reserved.</p>
                <p>Built with ❤️ for Student Collaboration.</p>
            </div>

        </footer>
    )
}

export default Footer