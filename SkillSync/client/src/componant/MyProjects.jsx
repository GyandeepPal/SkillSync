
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
    FaLayerGroup,
    FaEdit,
    FaTrash,
    FaTimes,
    FaSave
} from 'react-icons/fa'

import {
    getProjects,
    saveProjects,
    deleteProject
} from '../utils/projectStorage'

function MyProjects() {
    const [activeTab, setActiveTab] = useState('All')
    const [projects, setProjects] = useState(() => getProjects())
    const [editingProject, setEditingProject] = useState(null)
    const [formData, setFormData] = useState({})
    const [message, setMessage] = useState('')

    const myProjects = projects.filter(project => project.isMine)

    const filteredProjects = activeTab === 'All'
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

    const openEdit = project => {
        setEditingProject(project.id)
        setFormData({
            title: project.title || '',
            description: project.description || '',
            category: project.category || '',
            skills: (project.skills || []).join(', '),
            teamSize: project.teamSize || 3,
            duration: project.duration || '',
            status: project.status || 'Active'
        })
        setMessage('')
    }

    const handleChange = e => {
        const { name, value } = e.target

        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSave = e => {
        e.preventDefault()

        const selectedProject = projects.find(
            project => String(project.id) === String(editingProject)
        )

        if (!selectedProject || !selectedProject.isMine) return

        const skills = [...new Set(
            formData.skills
                .split(',')
                .map(skill => skill.trim())
                .filter(Boolean)
        )]

        const teamSize = Number(formData.teamSize)
        const currentMembers = Number(
            selectedProject.currentMembers ?? selectedProject.members ?? 1
        )

        if (!formData.title.trim() || !formData.description.trim()) {
            alert('Title and description are required.')
            return
        }

        if (!teamSize || teamSize < 1 || teamSize < currentMembers) {
            alert(`Team size cannot be less than current members (${currentMembers}).`)
            return
        }

        const updatedProjects = projects.map(project =>
            String(project.id) === String(editingProject)
                ? {
                    ...project,
                    title: formData.title.trim(),
                    description: formData.description.trim(),
                    category: formData.category,
                    skills,
                    teamSize,
                    duration: formData.duration,
                    status: formData.status
                }
                : project
        )

        const success = saveProjects(updatedProjects)

        if (success) {
            setProjects(updatedProjects)
            setEditingProject(null)
            setMessage('Project updated successfully!')
        } else {
            alert('Unable to update project.')
        }
    }

    const handleDelete = id => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this project?'
        )

        if (!confirmed) return

        const success = deleteProject(id)

        if (success) {
            setProjects(getProjects())
            setMessage('Project deleted successfully!')
        } else {
            alert('Unable to delete project.')
        }
    }

    return (
        <div className="MyProjects">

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

                    <Link to="/create-project" className="my-create-btn">
                        <FaPlus />
                        Create Project
                    </Link>
                </section>

                {message && (
                    <p className="my-project-message">{message}</p>
                )}

                <section className="my-projects-stats">
                    {stats.map((stat, index) => (
                        <div className="my-stat-card" key={index}>
                            <div className={`my-stat-icon ${stat.color}`}>
                                {stat.icon}
                            </div>
                            <p>{stat.title}</p>
                            <h2>{String(stat.count).padStart(2, '0')}</h2>
                        </div>
                    ))}
                </section>

                <section className="my-projects-section">

                    <div className="my-projects-section-heading">
                        <div>
                            <h2>All Projects</h2>
                            <p>Keep track of your project progress.</p>
                        </div>
                        <span>{filteredProjects.length} Projects</span>
                    </div>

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
                                        <span>{project.role || 'Member'}</span>
                                    </div>

                                    <div className="my-project-actions">
                                        <Link
                                            to={`/project/${project.id}`}
                                            className="my-view-project-btn"
                                        >
                                            View Project
                                            <FaArrowRight />
                                        </Link>

                                        {project.isMine && (
                                            <>
                                                <button
                                                    className="my-edit-project-btn"
                                                    onClick={() => openEdit(project)}
                                                >
                                                    <FaEdit /> Edit
                                                </button>

                                                <button
                                                    className="my-delete-project-btn"
                                                    onClick={() => handleDelete(project.id)}
                                                >
                                                    <FaTrash /> Delete
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </article>
                            ))
                        ) : (
                            <div className="my-projects-empty">
                                <div className="my-empty-icon">
                                    <FaFolder />
                                </div>
                                <h3>No Projects Found</h3>
                                <p>No projects available in this category.</p>
                                <Link to="/create-project">
                                    <FaPlus />
                                    Create Your First Project
                                </Link>
                            </div>
                        )}
                    </div>
                </section>
            </main>

            {editingProject !== null && (
                <div className="my-edit-modal-overlay">
                    <div className="my-edit-modal">
                        <div className="my-edit-modal-heading">
                            <div>
                                <h2>Edit Project</h2>
                                <p>Update your project details.</p>
                            </div>

                            <button
                                type="button"
                                className="my-edit-close"
                                onClick={() => setEditingProject(null)}
                                aria-label="Close"
                            >
                                <FaTimes />
                            </button>
                        </div>

                        <form onSubmit={handleSave}>
                            <div className="my-edit-form-grid">

                                <div className="my-edit-field">
                                    <label>Project Title</label>
                                    <input
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="my-edit-field">
                                    <label>Category</label>
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select Category</option>
                                        <option>Web Development</option>
                                        <option>App Development</option>
                                        <option>AI / ML</option>
                                        <option>Data Science</option>
                                        <option>Other</option>
                                    </select>
                                </div>

                                <div className="my-edit-field full">
                                    <label>Description</label>
                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        rows="4"
                                        required
                                    />
                                </div>

                                <div className="my-edit-field full">
                                    <label>Skills (comma separated)</label>
                                    <input
                                        name="skills"
                                        value={formData.skills}
                                        onChange={handleChange}
                                        placeholder="React, Node.js, MongoDB"
                                    />
                                </div>

                                <div className="my-edit-field">
                                    <label>Team Size</label>
                                    <input
                                        type="number"
                                        name="teamSize"
                                        min="1"
                                        value={formData.teamSize}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="my-edit-field">
                                    <label>Duration</label>
                                    <input
                                        name="duration"
                                        value={formData.duration}
                                        onChange={handleChange}
                                        placeholder="2-3 Months"
                                    />
                                </div>

                                <div className="my-edit-field full">
                                    <label>Project Status</label>
                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                    >
                                        <option>Active</option>
                                        <option>Pending</option>
                                        <option>Completed</option>
                                    </select>
                                </div>

                            </div>

                            <div className="my-edit-modal-actions">
                                <button
                                    type="button"
                                    className="my-edit-cancel-btn"
                                    onClick={() => setEditingProject(null)}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="my-edit-save-btn"
                                >
                                    <FaSave /> Save Changes
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

        </div>
    )
}

export default MyProjects
