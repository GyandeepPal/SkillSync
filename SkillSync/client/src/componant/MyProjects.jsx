
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './MyProjects.css'

import {
    FaFolder,
    FaPlus,
    FaUsers,
    FaArrowRight,
    FaCheckCircle,
    FaClock,
    FaLayerGroup
} from 'react-icons/fa'

import { getProjects } from '../utils/projectStorage'

function MyProjects() {

    const [activeTab, setActiveTab] = useState('All')
    const [projects] = useState(() => getProjects())

    const myProjects = projects.filter(project => project.isMine)

    const filteredProjects =
        activeTab === 'All'
            ? myProjects
            : myProjects.filter(project => project.status === activeTab)

    const activeCount = myProjects.filter(
        project => project.status === 'Active'
    ).length

    const pendingCount = myProjects.filter(
        project => project.status === 'Pending'
    ).length

    const completedCount = myProjects.filter(
        project => project.status === 'Completed'
    ).length

    const stats = [
        {
            title: 'Total Projects',
            count: myProjects.length,
            icon: <FaLayerGroup />,
            color: 'blue'
        },
        {
            title: 'Active Projects',
            count: activeCount,
            icon: <FaFolder />,
            color: 'green'
        },
        {
            title: 'Pending Projects',
            count: pendingCount,
            icon: <FaClock />,
            color: 'orange'
        },
        {
            title: 'Completed Projects',
            count: completedCount,
            icon: <FaCheckCircle />,
            color: 'teal'
        }
    ]

    const getStatusClass = status => {
        if (status === 'Active') return 'my-status-active'
        if (status === 'Pending') return 'my-status-pending'
        if (status === 'Completed') return 'my-status-completed'
        return ''
    }

    return (
        <div className="MyProjects">

            {/* Navbar */}
            <header className="my-projects-navbar">

                <div className="my-projects-navbar-inner">

                    <Link to="/dashboard" className="my-projects-brand">
                        <span>SS</span>
                        SkillSync
                    </Link>

                    <nav className="my-projects-nav">
                        <Link to="/dashboard">Dashboard</Link>
                        <Link to="/explore">Explore Projects</Link>
                        <Link to="/profile" className="my-profile-link">
                            My Profile
                        </Link>
                    </nav>

                </div>

            </header>

            <main className="my-projects-container">

                {/* Heading */}
                <section className="my-projects-heading">

                    <div>
                        <span className="my-projects-eyebrow">
                            PROJECT WORKSPACE
                        </span>

                        <h1>My Projects</h1>

                        <p>
                            Manage your created and joined projects in one place.
                        </p>
                    </div>

                    <Link
                        to="/create-project"
                        className="my-create-btn"
                    >
                        <FaPlus />
                        Create Project
                    </Link>

                </section>

                {/* Statistics */}
                <section className="my-projects-stats">

                    {stats.map((stat, index) => (
                        <div className="my-stat-card" key={index}>

                            <div className={`my-stat-icon ${stat.color}`}>
                                {stat.icon}
                            </div>

                            <p>{stat.title}</p>

                            <h2>
                                {String(stat.count).padStart(2, '0')}
                            </h2>

                        </div>
                    ))}

                </section>

                {/* Project Section */}
                <section className="my-projects-section">

                    <div className="my-projects-section-heading">
                        <div>
                            <h2>All Projects</h2>
                            <p>
                                Keep track of your project progress.
                            </p>
                        </div>

                        <span>
                            {filteredProjects.length} Projects
                        </span>
                    </div>

                    {/* Tabs */}
                    <div className="my-projects-tabs">

                        {['All', 'Active', 'Pending', 'Completed'].map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={activeTab === tab ? 'active' : ''}
                            >
                                {tab}

                                <span>
                                    {tab === 'All'
                                        ? myProjects.length
                                        : myProjects.filter(
                                            project => project.status === tab
                                        ).length}
                                </span>
                            </button>
                        ))}

                    </div>

                    {/* Project Cards */}
                    <div className="my-projects-grid">

                        {filteredProjects.length > 0 ? (

                            filteredProjects.map(project => (

                                <article
                                    className="my-project-card"
                                    key={project.id}
                                >

                                    <div className="my-project-card-top">

                                        <div className="my-project-folder">
                                            <FaFolder />
                                        </div>

                                        <span className={`my-project-status ${getStatusClass(project.status)}`}>
                                            {project.status}
                                        </span>

                                    </div>

                                    <span className="my-project-category">
                                        {project.category || 'Student Project'}
                                    </span>

                                    <h3>{project.title}</h3>

                                    <p className="my-project-description">
                                        {project.description}
                                    </p>

                                    <div className="my-project-skills">
                                        {(project.skills || []).map((skill, index) => (
                                            <span key={`${skill}-${index}`}>
                                                {skill}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="my-project-meta">

                                        <span>
                                            <FaUsers />
                                            {project.currentMembers ?? project.members ?? 1} Members
                                        </span>

                                        <span>
                                            {project.role || 'Member'}
                                        </span>

                                    </div>

                                    <Link
                                        to={`/project/${project.id}`}
                                        className="my-view-project-btn"
                                    >
                                        View Project
                                        <FaArrowRight />
                                    </Link>

                                </article>

                            ))

                        ) : (

                            <div className="my-projects-empty">

                                <div className="my-empty-icon">
                                    <FaFolder />
                                </div>

                                <h3>No Projects Found</h3>

                                <p>
                                    No projects available in this category.
                                </p>

                                <Link to="/create-project">
                                    <FaPlus />
                                    Create Your First Project
                                </Link>

                            </div>

                        )}

                    </div>

                </section>

            </main>

        </div>
    )
}

export default MyProjects
