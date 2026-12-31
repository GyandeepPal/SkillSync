import React from 'react'
import './Projects.css'
import { FaGithub, FaArrowRight } from 'react-icons/fa'

const Projects = () => {
    return (
        <section className="Projects">

            <div className="projects-heading">
                <h2 className='Featured-Projects'>Featured Projects</h2>
                <p>Explore amazing projects and find your next collaboration.</p>
            </div>

            <div className="projects-container">

                {/* Project 1 */}
                <div className="Project-card">
                    <div className="project-image">
                        <img src="https://images.unsplash.com/photo-1557821552-17105176677c?w=800" alt="E-Commerce Project" />
                    </div>

                    <div className="project-content">
                        <h3>E-Commerce Website</h3>
                        <p>A modern online shopping platform with cart and payment features.</p>

                        <div className="tech-stack">
                            <span>React</span>
                            <span>Node.js</span>
                            <span>MongoDB</span>
                        </div>

                        <button className="project-btn">
                            <FaGithub /> View Project <FaArrowRight />
                        </button>
                    </div>
                </div>

                {/* Project 2 */}
                <div className="Project-card">
                    <div className="project-image">
                        <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800" alt="AI Chatbot Project" />
                    </div>

                    <div className="project-content">
                        <h3>AI Chatbot</h3>
                        <p>An intelligent chatbot that helps users get instant answers.</p>

                        <div className="tech-stack">
                            <span>Python</span>
                            <span>AI</span>
                            <span>React</span>
                        </div>

                        <button className="project-btn">
                            <FaGithub /> View Project <FaArrowRight />
                        </button>
                    </div>
                </div>

                {/* Project 3 */}
                <div className="Project-card">
                    <div className="project-image">
                        <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800" alt="Student Management Project" />
                    </div>

                    <div className="project-content">
                        <h3>Student Management System</h3>
                        <p>A platform to manage student records, attendance and performance.</p>

                        <div className="tech-stack">
                            <span>JavaScript</span>
                            <span>Express</span>
                            <span>MongoDB</span>
                        </div>

                        <button className="project-btn">
                            <FaGithub /> View Project <FaArrowRight />
                        </button>
                    </div>
                </div>

            </div>
        </section>
    )
}

export default Projects