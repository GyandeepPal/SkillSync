
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './Dashboard.css'


import { useNavigate } from 'react-router-dom'
import { logoutUser } from '../utils/authStorage'

import {
    FaHome,
    FaFolder,
    FaUsers,
    FaEnvelope,
    FaCog,
    FaPlus,
    FaSearch,
    FaBell,
    FaCodeBranch,
    FaArrowRight,
    FaBars,
    FaTimes
} from 'react-icons/fa'

import { getProjects } from '../utils/projectStorage'
import { getRequests } from '../utils/requestStorage'

const Dashboard = () => {

    const [menuOpen, setMenuOpen] = useState(false)

    const closeMenu = () => setMenuOpen(false)

    // Get projects and requests from localStorage
    const projects = getProjects()
    const requests = getRequests()

    // My Projects
    const myProjects = projects.filter(
        project => project.isMine
    )

    // Recommended Projects
    const recommendedProjects = projects
        .filter(project => !project.isMine)
        .slice(0, 6)

    // Request Statistics
    const receivedRequests = requests.filter(
        request => request.type === 'received'
    )

    const sentRequests = requests.filter(
        request => request.type === 'sent'
    )

    const pendingRequests = receivedRequests.filter(
        request => request.status === 'Pending'
    ).length

    const acceptedTeams = sentRequests.filter(
        request => request.status === 'Accepted'
    ).length

    const completedProjects = myProjects.filter(
        project => project.status === 'Completed'
    ).length

    const stats = [
        {
            title: 'My Projects',
            count: myProjects.length,
            icon: <FaFolder />,
            color: 'purple'
        },
        {
            title: 'My Teams',
            count: acceptedTeams,
            icon: <FaUsers />,
            color: 'blue'
        },
        {
            title: 'Pending Requests',
            count: pendingRequests,
            icon: <FaEnvelope />,
            color: 'green'
        },
        {
            title: 'Completed Projects',
            count: completedProjects,
            icon: <FaCodeBranch />,
            color: 'orange'
        }
    ]

    const activities = [
        {
            title: 'Welcome to SkillSync!',
            description: 'Your student workspace is ready.',
            time: 'Today'
        },
        {
            title: 'Explore new projects',
            description: 'Find teammates for your next big idea.',
            time: 'Today'
        },
        {
            title: 'Manage your requests',
            description: 'Check your collaboration requests.',
            time: 'Today'
        }
    ]

    const navigate = useNavigate()

    const handleLogout = () => {
        logoutUser()
        navigate('/login')
    }
    return (
        <div className="Dashboard">

            {/* Mobile Overlay */}
            {menuOpen && (
                <div
                    className="dashboard-overlay"
                    onClick={closeMenu}
                />
            )}

            {/* Sidebar */}
            <aside className={`dashboard-sidebar ${menuOpen ? 'sidebar-open' : ''}`}>

                <div className="dashboard-logo">
                    <h2>Skill<span>Sync</span></h2>

                    <button
                        className="sidebar-close"
                        onClick={closeMenu}
                        aria-label="Close menu"
                    >
                        <FaTimes />
                    </button>
                </div>

                <p className="sidebar-label">MENU</p>

                <ul className="dashboard-nav">

                    <li className="active">
                        <Link to="/dashboard" onClick={closeMenu}>
                            <FaHome /> Dashboard
                        </Link>
                    </li>

                    <li>
                        <Link to="/explore" onClick={closeMenu}>
                            <FaSearch /> Explore Projects
                        </Link>
                    </li>

                    <li>
                        <Link to="/my-projects" onClick={closeMenu}>
                            <FaFolder /> My Projects
                        </Link>
                    </li>

                    <li>
                        <Link to="/my-teams" onClick={closeMenu}>
                            <FaUsers /> My Teams
                        </Link>
                    </li>

                    <li>
                        <Link to="/requests" onClick={closeMenu}>
                            <FaEnvelope /> Requests
                        </Link>
                    </li>

                </ul>

                <div className="sidebar-bottom">
                    <FaCog /> Settings
                    <Link to="/" onClick={closeMenu}>
                        Back to Home
                    </Link>
                </div>
                <button
                    onClick={handleLogout}
                    className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
                >
                    Logout
                </button>

            </aside>

            {/* Main Content */}
            <main className="dashboard-main">

                {/* Topbar */}
                <header className="dashboard-topbar">

                    <div className="dashboard-heading">

                        <button
                            className="dashboard-menu-btn"
                            onClick={() => setMenuOpen(!menuOpen)}
                            aria-label="Toggle menu"
                        >
                            {menuOpen ? <FaTimes /> : <FaBars />}
                        </button>

                        <div>
                            <h2>Dashboard</h2>
                            <p>Welcome back to your workspace!</p>
                        </div>

                    </div>

                    <div className="dashboard-user">
                        <FaBell />
                        <div className="user-avatar">G</div>
                        <span>Student</span>
                    </div>

                </header>

                {/* Welcome */}
                <section className="dashboard-welcome">

                    <div>
                        <h1>Welcome back, Student! 👋</h1>
                        <p>
                            Ready to collaborate and build something amazing?
                        </p>
                    </div>

                    <Link
                        to="/create-project"
                        className="create-project-btn"
                    >
                        <FaPlus /> Create Project
                    </Link>

                </section>

                {/* Statistics */}
                <section className="dashboard-stats">

                    {stats.map((stat, index) => (
                        <div className="stat-card" key={index}>

                            <div className={`stat-icon ${stat.color}`}>
                                {stat.icon}
                            </div>

                            <p>{stat.title}</p>

                            <h2>
                                {String(stat.count).padStart(2, '0')}
                            </h2>

                        </div>
                    ))}

                </section>

                {/* Recommended Projects */}
                <section className="dashboard-projects">

                    <div className="dashboard-section-heading">

                        <div>
                            <h2>Recommended Projects</h2>
                            <p>
                                Discover projects that match your interests.
                            </p>
                        </div>

                        <Link to="/explore" className="view-all-btn">
                            View All <FaArrowRight />
                        </Link>

                    </div>

                    <div className="dashboard-project-grid">

                        {recommendedProjects.length > 0 ? (

                            recommendedProjects.map(project => (

                                <div
                                    className="dashboard-project-card"
                                    key={project.id}
                                >

                                    <div className="project-card-top">

                                        <div className="project-folder">
                                            <FaFolder />
                                        </div>

                                        <span>Open Project</span>

                                    </div>

                                    <h3>{project.title}</h3>

                                    <p>{project.description}</p>

                                    <div className="project-skills">
                                        {(project.skills || []).map((skill, index) => (
                                            <span key={`${skill}-${index}`}>
                                                {skill}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="project-card-footer">

                                        <span>
                                            <FaUsers />
                                            {' '}
                                            {project.currentMembers ?? project.members ?? 1}
                                            {' '}Members
                                        </span>

                                        <Link to={`/project/${project.id}`}>
                                            Explore <FaArrowRight />
                                        </Link>

                                    </div>

                                </div>

                            ))

                        ) : (

                            <div className="empty-projects">
                                <h3>No recommended projects yet.</h3>
                                <p>Explore projects and find your next team.</p>

                                <Link to="/explore">
                                    Explore Projects <FaArrowRight />
                                </Link>
                            </div>

                        )}

                    </div>

                </section>

                {/* Recent Activity */}
                <section className="dashboard-activity">

                    <h2>Recent Activity</h2>

                    {activities.map((activity, index) => (
                        <div className="activity-item" key={index}>

                            <div className="activity-dot"></div>

                            <div>
                                <h4>{activity.title}</h4>
                                <p>{activity.description}</p>
                            </div>

                            <span>{activity.time}</span>

                        </div>
                    ))}

                </section>


            </main>

        </div>
    )
}

export default Dashboard
