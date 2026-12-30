
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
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
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setError('')

        if (!formData.skills.trim()) {
            setError('Please enter at least one required skill.')
            return
        }

        const project = addProject(formData)

        if (project) {
            alert('Project created successfully!')
            navigate('/my-projects')
        }
    }

    return (
        <div className="min-h-screen bg-[#0B0F19] px-4 py-8 text-white md:px-10">

            <div className="mx-auto mb-8 flex max-w-5xl items-center justify-between">
                <Link to="/dashboard" className="text-xl font-bold text-purple-400">
                    SkillSync
                </Link>

                <Link
                    to="/dashboard"
                    className="rounded-lg border border-gray-700 px-4 py-2 text-sm text-gray-300 hover:bg-gray-800"
                >
                    ← Back to Dashboard
                </Link>
            </div>

            <div className="mx-auto mb-8 max-w-3xl text-center">
                <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-purple-400">
                    Build Something Amazing
                </p>

                <h1 className="mb-3 text-3xl font-bold md:text-4xl">
                    Create a New Project
                </h1>

                <p className="text-gray-400">
                    Share your idea and find talented teammates to build it together.
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-gray-800 bg-[#141A29] p-6 shadow-xl md:p-8"
            >

                {error && (
                    <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
                        {error}
                    </div>
                )}

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Project Title *
                    </label>

                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="e.g. AI Powered Chatbot"
                        required
                        maxLength={80}
                        className="w-full rounded-lg border border-gray-700 bg-[#0B0F19] px-4 py-3 outline-none focus:border-purple-500"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Project Category *
                    </label>

                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-gray-700 bg-[#0B0F19] px-4 py-3 outline-none focus:border-purple-500"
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

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Project Description *
                    </label>

                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Explain your project idea, goals and what you want to build..."
                        required
                        maxLength={1000}
                        rows="5"
                        className="w-full resize-none rounded-lg border border-gray-700 bg-[#0B0F19] px-4 py-3 outline-none focus:border-purple-500"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Required Skills *
                    </label>

                    <input
                        type="text"
                        name="skills"
                        value={formData.skills}
                        onChange={handleChange}
                        placeholder="React, Node.js, MongoDB..."
                        required
                        className="w-full rounded-lg border border-gray-700 bg-[#0B0F19] px-4 py-3 outline-none focus:border-purple-500"
                    />

                    <p className="mt-2 text-xs text-gray-500">
                        Separate skills with commas.
                    </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">

                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            Team Size
                        </label>

                        <select
                            name="teamSize"
                            value={formData.teamSize}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-gray-700 bg-[#0B0F19] px-4 py-3 outline-none focus:border-purple-500"
                        >
                            <option value="2">2 Members</option>
                            <option value="3">3 Members</option>
                            <option value="4">4 Members</option>
                            <option value="5">5 Members</option>
                            <option value="6">6 Members</option>
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            Project Duration
                        </label>

                        <select
                            name="duration"
                            value={formData.duration}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-gray-700 bg-[#0B0F19] px-4 py-3 outline-none focus:border-purple-500"
                        >
                            <option value="">Select Duration</option>
                            <option value="1-2 Weeks">1-2 Weeks</option>
                            <option value="1 Month">1 Month</option>
                            <option value="2-3 Months">2-3 Months</option>
                            <option value="3+ Months">3+ Months</option>
                        </select>
                    </div>

                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Team Availability
                    </label>

                    <select
                        name="availability"
                        value={formData.availability}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-700 bg-[#0B0F19] px-4 py-3 outline-none focus:border-purple-500"
                    >
                        <option value="">Select Availability</option>
                        <option value="Part Time">Part Time</option>
                        <option value="Full Time">Full Time</option>
                        <option value="Flexible">Flexible</option>
                    </select>
                </div>

                <button
                    type="submit"
                    className="w-full rounded-lg bg-purple-600 py-3 font-semibold transition hover:bg-purple-700"
                >
                    Create Project →
                </button>

            </form>
        </div>
    )
}

export default CreateProject
