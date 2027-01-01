
import React, { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Dashboard.css'

import {
    FaSearch,
    FaPlus,
    FaUsers,
    FaArrowRight,
    FaSignOutAlt
} from 'react-icons/fa'

import { logoutUser } from '../utils/authStorage'
import { getProjects } from '../utils/projectStorage'
import { getRequests } from '../utils/requestStorage'

const Dashboard = () => {
    const navigate = useNavigate()

    const [search, setSearch] = useState('')
    const [selectedSkill, setSelectedSkill] = useState('All Skills')
    const [selectedStatus, setSelectedStatus] = useState('All Status')

    // Live data states
    const [projects, setProjects] = useState(() => getProjects())
    const [requests, setRequests] = useState(() => getRequests())

    // Refresh data when Dashboard opens or browser regains focus
    useEffect(() => {
        const refreshData = () => {
            setProjects(getProjects())
            setRequests(getRequests())
        }

        refreshData()

        window.addEventListener('focus', refreshData)

        const handleVisibilityChange = () => {
            if (document.visibilityState === 'visible') {
                refreshData()
            }
        }

        document.addEventListener('visibilitychange', handleVisibilityChange)

        return () => {
            window.removeEventListener('focus', refreshData)
            document.removeEventListener(
                'visibilitychange',
                handleVisibilityChange
            )
        }
    }, [])

    // My projects
    const myProjects = projects.filter(project => project.isMine)

    // Other users' projects
    const recommendedProjects = projects.filter(
        project => !project.isMine
    )

    // Available teams: not full and not completed
    const availableProjects = recommendedProjects.filter(project => {
        const currentMembers = Number(
            project.currentMembers ?? project.members ?? 1
        )

        const teamSize = Number(project.teamSize ?? 4)

        return (
            currentMembers < teamSize &&
            project.status !== 'Completed'
        )
    })

    // Dynamic maximum team size
    const maxTeamSize = recommendedProjects.length > 0
        ? Math.max(
            ...recommendedProjects.map(project =>
                Number(project.teamSize ?? 4)
            )
        )
        : 0

    // Sent requests
    const sentRequests = requests.filter(
        request => request.type === 'sent'
    )

    const skillOptions = [
        ...new Set(
            recommendedProjects.flatMap(project => project.skills || [])
        )
    ]

    // Search and filters
    const filteredProjects = useMemo(() => {
        return recommendedProjects.filter(project => {
            const matchesSearch =
                (project.title || '')
                    .toLowerCase()
                    .includes(search.toLowerCase()) ||
                (project.description || '')
                    .toLowerCase()
                    .includes(search.toLowerCase())

            const matchesSkill =
                selectedSkill === 'All Skills' ||
                (project.skills || []).includes(selectedSkill)

            const matchesStatus =
                selectedStatus === 'All Status' ||
                (project.status || '').toLowerCase() ===
                selectedStatus.toLowerCase()

            return matchesSearch && matchesSkill && matchesStatus
        })
    }, [
        projects,
        search,
        selectedSkill,
        selectedStatus
    ])

    const handleLogout = () => {
        logoutUser()
        navigate('/login')
    }

    return (
        <div className="Dashboard">

            {/* Navbar */}
            <header className="dashboard-navbar">
                <div className="navbar-container">

                    <Link to="/" className="dashboard-brand">
                        <span className="brand-icon">SS</span>
                        <span>SkillSync</span>
                    </Link>

                    <nav className="dashboard-nav">
                        <Link to="/explore" className="nav-active">
                            Events & Teams
                        </Link>

                        <Link to="/requests">
                            My Requests
                            {sentRequests.length > 0 && (
                                <span className="request-count">
                                    {sentRequests.length}
                                </span>
                            )}
                        </Link>
                    </nav>

                    <div className="navbar-actions">
                        <div className="student-profile">
                            <div className="student-avatar">S</div>
                            <div>
                                <strong>Student</strong>
                                <span>B.Tech CSE Student</span>
                            </div>
                        </div>

                        <Link to="/create-project" className="post-team-btn">
                            <FaPlus /> Post Team
                        </Link>

                        <button
                            className="logout-btn"
                            onClick={handleLogout}
                        >
                            <FaSignOutAlt />
                            <span>Logout</span>
                        </button>
                    </div>

                </div>
            </header>

            {/* Main */}
            <main className="dashboard-container">

                {/* Welcome Banner */}
                <section className="dashboard-hero">

                    <div className="hero-content">
                        <h1>Welcome back, Student!</h1>
                        <p>
                            Find your perfect teammates, join exciting projects
                            and build something meaningful together.
                        </p>
                    </div>

                    <div className="hero-stats">
                        <div className="hero-stat">
                            <h2>{availableProjects.length}</h2>
                            <span>Available Teams</span>
                        </div>

                        <div className="hero-stat">
                            <h2>{maxTeamSize}</h2>
                            <span>Max Team Size</span>
                        </div>
                    </div>

                </section>

                {/* Filters */}
                <section className="dashboard-filters">

                    <div className="search-box">
                        <FaSearch />
                        <input
                            type="text"
                            placeholder="Search hackathon or team..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>

                    <select
                        value={selectedSkill}
                        onChange={e => setSelectedSkill(e.target.value)}
                    >
                        <option>All Skills</option>

                        {skillOptions.map(skill => (
                            <option key={skill} value={skill}>
                                {skill}
                            </option>
                        ))}
                    </select>

                    <select
                        value={selectedStatus}
                        onChange={e => setSelectedStatus(e.target.value)}
                    >
                        <option value="All Status">All Status</option>
                        <option value="Active">Active</option>
                        <option value="Pending">Pending</option>
                        <option value="Completed">Completed</option>
                    </select>

                </section>

                {/* Project Heading */}
                <section className="projects-heading">
                    <div>
                        <h2>Discover Teams</h2>
                        <p>Explore projects and find your next team.</p>
                    </div>

                    <span>{filteredProjects.length} Teams Found</span>
                </section>

                {/* Project Cards */}
                <section className="dashboard-project-grid">

                    {filteredProjects.length > 0 ? (
                        filteredProjects.map(project => {
                            const currentMembers = Number(
                                project.currentMembers ??
                                project.members ??
                                1
                            )

                            const teamSize = Number(
                                project.teamSize ?? 4
                            )

                            const isFull = currentMembers >= teamSize

                            return (
                                <article
                                    className="dashboard-project-card"
                                    key={project.id}
                                >

                                    <div className="project-card-header">
                                        <div>
                                            <h3>{project.title}</h3>
                                            <p>
                                                {project.category || 'Student Project'}
                                            </p>
                                        </div>

                                        <span className={`project-status ${isFull ? 'full' : 'open'}`}>
                                            {isFull ? 'Team Full' : 'Open to Join'}
                                        </span>
                                    </div>

                                    <p className="project-description">
                                        {project.description ||
                                            'Join this project and collaborate with other students.'}
                                    </p>

                                    <div className="project-skills">
                                        {(project.skills || []).map((skill, index) => (
                                            <span key={`${skill}-${index}`}>
                                                {skill}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="project-card-footer">
                                        <span className="member-count">
                                            <FaUsers />
                                            Members: <strong>
                                                {currentMembers}/{teamSize}
                                            </strong>
                                        </span>

                                        <Link
                                            to={`/project/${project.id}`}
                                            className={isFull ? 'roster-btn' : 'join-btn'}
                                        >
                                            {isFull ? 'View Details' : 'Request to Join'}
                                        </Link>
                                    </div>

                                </article>
                            )
                        })
                    ) : (
                        <div className="no-projects">
                            <h3>No teams found</h3>
                            <p>Try changing your search or filters.</p>

                            <button
                                onClick={() => {
                                    setSearch('')
                                    setSelectedSkill('All Skills')
                                    setSelectedStatus('All Status')
                                }}
                            >
                                Clear Filters
                            </button>
                        </div>
                    )}

                </section>

                {/* My Projects */}
                <section className="my-projects-link">
                    <div>
                        <h3>Your Projects</h3>
                        <p>
                            You currently have {myProjects.length} projects.
                        </p>
                    </div>

                    <Link to="/my-projects">
                        View My Projects <FaArrowRight />
                    </Link>
                </section>

            </main>
        </div>
    )
}

export default Dashboard
