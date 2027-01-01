
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
    FaArrowLeft,
    FaPlus,
    FaCode,
    FaUsers,
    FaClock,
    FaCheckCircle
} from 'react-icons/fa'

import './CreateProject.css'
import { addProject } from '../utils/projectStorage'

function CreateProject() {
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        title: '',
        category: '',
        description: '',
        skills: '',
        teamSize: '3',
        duration: '',
        availability: ''
    })

    const [error, setError] = useState('')

    const handleChange = (e) => {
        const { name, value } = e.target

        setFormData(prev => ({
            ...prev,
            [name]: value
        }))

        setError('')
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setError('')

        if (!formData.title.trim()) {
            setError('Please enter project title.')
            return
        }

        if (!formData.category) {
            setError('Please select project category.')
            return
        }

        if (!formData.description.trim()) {
            setError('Please enter project description.')
            return
        }

        if (!formData.skills.trim()) {
            setError('Please enter at least one required skill.')
            return
        }

        const project = addProject(formData)

        if (!project) {
            setError('Unable to create project. Please try again.')
            return
        }

        alert('Project created successfully!')
        navigate('/my-projects')
    }

    return (
        <div className="create-project-page">

            <nav className="create-project-navbar">
                <Link to="/" className="create-project-brand">
                    Skill<span>Sync</span>
                </Link>

                <div className="create-project-nav-links">
                    <Link to="/dashboard">Dashboard</Link>
                    <Link to="/explore">Explore</Link>
                    <Link to="/my-projects">My Projects</Link>
                    <Link to="/profile">My Profile</Link>
                </div>

                <Link to="/dashboard" className="create-back-link">
                    <FaArrowLeft /> Back
                </Link>
            </nav>

            <main className="create-project-container">

                <div className="create-project-heading">
                    <span className="create-project-eyebrow">
                        BUILD SOMETHING AMAZING
                    </span>

                    <h1>Create a New Project</h1>

                    <p>
                        Share your idea and find talented teammates to build it together.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="create-project-form"
                >

                    <div className="create-form-heading">
                        <div className="create-form-icon">
                            <FaPlus />
                        </div>

                        <div>
                            <h2>Project Details</h2>
                            <p>Fill in the information about your project.</p>
                        </div>
                    </div>

                    {error && (
                        <div className="create-error-message">
                            {error}
                        </div>
                    )}

                    <div className="create-form-group">
                        <label>Project Title <span>*</span></label>

                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="e.g. AI Powered Chatbot"
                            required
                            maxLength={80}
                        />
                    </div>

                    <div className="create-form-group">
                        <label>Project Category <span>*</span></label>

                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Category</option>
                            <option value="Web Development">Web Development</option>
                            <option value="App Development">App Development</option>
                            <option value="AI / ML">AI / ML</option>
                            <option value="Data Science">Data Science</option>
                            <option value="Blockchain">Blockchain</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div className="create-form-group">
                        <label>Project Description <span>*</span></label>

                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Explain your project idea, goals and what you want to build..."
                            required
                            maxLength={1000}
                            rows="5"
                        />

                        <small>
                            {formData.description.length}/1000 characters
                        </small>
                    </div>

                    <div className="create-form-group">
                        <label>
                            <FaCode /> Required Skills <span>*</span>
                        </label>

                        <input
                            type="text"
                            name="skills"
                            value={formData.skills}
                            onChange={handleChange}
                            placeholder="React, Node.js, MongoDB..."
                            required
                        />

                        <small>Separate multiple skills with commas.</small>
                    </div>

                    <div className="create-form-grid">

                        <div className="create-form-group">
                            <label>
                                <FaUsers /> Team Size
                            </label>

                            <select
                                name="teamSize"
                                value={formData.teamSize}
                                onChange={handleChange}
                            >
                                <option value="2">2 Members</option>
                                <option value="3">3 Members</option>
                                <option value="4">4 Members</option>
                                <option value="5">5 Members</option>
                                <option value="6">6 Members</option>
                            </select>
                        </div>

                        <div className="create-form-group">
                            <label>
                                <FaClock /> Project Duration
                            </label>

                            <select
                                name="duration"
                                value={formData.duration}
                                onChange={handleChange}
                            >
                                <option value="">Select Duration</option>
                                <option value="1-2 Weeks">1-2 Weeks</option>
                                <option value="1 Month">1 Month</option>
                                <option value="2-3 Months">2-3 Months</option>
                                <option value="3+ Months">3+ Months</option>
                            </select>
                        </div>

                    </div>

                    <div className="create-form-group">
                        <label>Team Availability</label>

                        <select
                            name="availability"
                            value={formData.availability}
                            onChange={handleChange}
                        >
                            <option value="">Select Availability</option>
                            <option value="Part Time">Part Time</option>
                            <option value="Full Time">Full Time</option>
                            <option value="Flexible">Flexible</option>
                        </select>
                    </div>

                    <div className="create-form-actions">

                        <Link to="/my-projects" className="create-cancel-button">
                            Cancel
                        </Link>

                        <button type="submit" className="create-submit-button">
                            <FaCheckCircle /> Create Project
                        </button>

                    </div>

                </form>
            </main>
        </div>
    )
}

export default CreateProject
