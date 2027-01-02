
import React from 'react'
import {
    FaUsers,
    FaLightbulb,
    FaBullseye,
    FaGraduationCap,
    FaCode,
    FaHandshake
} from 'react-icons/fa'

import './About.css'

function About() {
    return (
        <section className="About" id="about">

            {/* Hero Section */}
            <div className="about-hero">
                <span className="about-tag">ABOUT SKILLSYNC</span>

                <h1>
                    Build Together.
                    <span> Grow Together.</span>
                </h1>

                <p>
                    SkillSync helps students connect, collaborate and
                    build meaningful projects with people who share
                    similar skills and interests.
                </p>
            </div>

            {/* Introduction */}
            <div className="about-intro">

                <div className="about-intro-content">
                    <span className="about-label">WHO WE ARE</span>

                    <h2>
                        A Platform Where
                        <span> Ideas Become Reality</span>
                    </h2>

                    <p>
                        SkillSync is a student collaboration platform
                        designed to make finding the right project
                        teammates easier.
                    </p>

                    <p>
                        Whether you are interested in web development,
                        AI, hackathons or personal projects, SkillSync
                        helps you discover opportunities and connect
                        with students who want to build something
                        meaningful.
                    </p>
                </div>

                <div className="about-intro-card">
                    <div className="about-icon">
                        <FaUsers />
                    </div>

                    <h3>One Community</h3>

                    <p>
                        Connect with students, share ideas and
                        create projects together.
                    </p>
                </div>

            </div>

            {/* Mission and Vision */}
            <div className="about-purpose">

                <div className="purpose-card">
                    <div className="purpose-icon">
                        <FaBullseye />
                    </div>

                    <h3>Our Mission</h3>

                    <p>
                        To help students find the right teammates,
                        improve their skills and turn their ideas
                        into real-world projects.
                    </p>
                </div>

                <div className="purpose-card">
                    <div className="purpose-icon">
                        <FaLightbulb />
                    </div>

                    <h3>Our Vision</h3>

                    <p>
                        To create a collaborative student community
                        where learning, innovation and teamwork
                        grow together.
                    </p>
                </div>

            </div>

            {/* Features */}
            <div className="about-features">

                <div className="about-section-heading">
                    <span className="about-label">WHAT WE OFFER</span>

                    <h2>
                        Everything You Need
                        <span> To Collaborate</span>
                    </h2>

                    <p>
                        Discover opportunities and make your
                        college project journey better.
                    </p>
                </div>

                <div className="about-feature-grid">

                    <div className="about-feature-card">
                        <FaUsers />

                        <h3>Find Teammates</h3>

                        <p>
                            Connect with students according to
                            their skills and interests.
                        </p>
                    </div>

                    <div className="about-feature-card">
                        <FaCode />

                        <h3>Build Projects</h3>

                        <p>
                            Create personal projects and collaborate
                            with talented students.
                        </p>
                    </div>

                    <div className="about-feature-card">
                        <FaGraduationCap />

                        <h3>Explore Hackathons</h3>

                        <p>
                            Discover hackathon opportunities and
                            find teammates for competitions.
                        </p>
                    </div>

                    <div className="about-feature-card">
                        <FaHandshake />

                        <h3>Work Together</h3>

                        <p>
                            Share ideas, send collaboration requests
                            and grow as a team.
                        </p>
                    </div>

                </div>

            </div>

            {/* Bottom CTA */}
            <div className="about-bottom">
                <h2>Great Things Start With Collaboration.</h2>

                <p>
                    Find your team. Share your skills. Build something
                    amazing with SkillSync.
                </p>
            </div>

        </section>
    )
}

export default About
