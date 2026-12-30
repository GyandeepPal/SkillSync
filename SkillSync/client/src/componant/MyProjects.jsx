
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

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

    const statusStyle = {
        Active: 'bg-green-500/10 text-green-400',
        Pending: 'bg-yellow-500/10 text-yellow-400',
        Completed: 'bg-blue-500/10 text-blue-400'
    }

    return (
        <div className="min-h-screen bg-[#0B0F19] text-white">

            {/* Navbar */}
            <header className="flex items-center justify-between border-b border-gray-800 px-6 py-5 md:px-12">
                <Link to="/dashboard" className="text-2xl font-bold text-purple-400">
                    SkillSync
                </Link>

                <div className="flex items-center gap-4">
                    <Link
                        to="/dashboard"
                        className="text-sm text-gray-300 hover:text-purple-400"
                    >
                        Dashboard
                    </Link>

                    <Link
                        to="/profile"
                        className="rounded-full bg-purple-600 px-4 py-2 text-sm hover:bg-purple-700"
                    >
                        My Profile
                    </Link>
                </div>
            </header>

            <main className="mx-auto max-w-7xl px-5 py-10 md:px-10">

                {/* Heading */}
                <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-center">
                    <div>
                        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-purple-400">
                            Project Workspace
                        </p>

                        <h1 className="text-3xl font-bold md:text-4xl">
                            My Projects
                        </h1>

                        <p className="mt-2 text-gray-400">
                            Manage your created and joined projects in one place.
                        </p>
                    </div>

                    <Link
                        to="/create-project"
                        className="w-fit rounded-lg bg-purple-600 px-5 py-3 font-semibold transition hover:bg-purple-700"
                    >
                        + Create Project
                    </Link>
                </div>

                {/* Stats */}
                <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

                    <div className="rounded-xl border border-gray-800 bg-[#141A29] p-5">
                        <p className="text-sm text-gray-400">Total Projects</p>
                        <h2 className="mt-2 text-3xl font-bold">
                            {myProjects.length.toString().padStart(2, '0')}
                        </h2>
                    </div>

                    <div className="rounded-xl border border-gray-800 bg-[#141A29] p-5">
                        <p className="text-sm text-gray-400">Active Projects</p>
                        <h2 className="mt-2 text-3xl font-bold text-green-400">
                            {activeCount.toString().padStart(2, '0')}
                        </h2>
                    </div>

                    <div className="rounded-xl border border-gray-800 bg-[#141A29] p-5">
                        <p className="text-sm text-gray-400">Pending Projects</p>
                        <h2 className="mt-2 text-3xl font-bold text-yellow-400">
                            {pendingCount.toString().padStart(2, '0')}
                        </h2>
                    </div>

                    <div className="rounded-xl border border-gray-800 bg-[#141A29] p-5">
                        <p className="text-sm text-gray-400">Completed Projects</p>
                        <h2 className="mt-2 text-3xl font-bold text-blue-400">
                            {completedCount.toString().padStart(2, '0')}
                        </h2>
                    </div>

                </div>

                {/* Tabs */}
                <div className="mb-6 flex flex-wrap gap-3">
                    {['All', 'Active', 'Pending', 'Completed'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`rounded-lg px-5 py-2 text-sm font-medium transition ${
                                activeTab === tab
                                    ? 'bg-purple-600 text-white'
                                    : 'border border-gray-700 text-gray-400 hover:border-purple-500 hover:text-white'
                            }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Project Cards */}
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

                    {filteredProjects.map(project => (
                        <div
                            key={project.id}
                            className="rounded-xl border border-gray-800 bg-[#141A29] p-6 transition hover:-translate-y-1 hover:border-purple-500"
                        >

                            <div className="mb-4 flex items-center justify-between gap-3">
                                <span className="rounded-md bg-purple-500/10 px-3 py-1 text-xs text-purple-400">
                                    {project.category}
                                </span>

                                <span className={`rounded-full px-3 py-1 text-xs ${statusStyle[project.status] || 'bg-gray-700 text-gray-300'}`}>
                                    {project.status}
                                </span>
                            </div>

                            <h2 className="mb-3 text-xl font-bold">
                                {project.title}
                            </h2>

                            <p className="mb-5 min-h-16 text-sm leading-6 text-gray-400">
                                {project.description}
                            </p>

                            <div className="mb-5 flex flex-wrap gap-2">
                                {project.skills.map(skill => (
                                    <span
                                        key={skill}
                                        className="rounded-md bg-gray-800 px-3 py-1 text-xs text-gray-300"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>

                            <div className="mb-5 flex items-center justify-between border-t border-gray-800 pt-4 text-sm text-gray-400">
                                <span>
                                    👥 {project.currentMembers || project.members} Members
                                </span>

                                <span>{project.role}</span>
                            </div>

                            <div className="flex gap-3">
                                <Link
                                    to={`/project/${project.id}`}
                                    className="flex-1 rounded-lg bg-purple-600 py-2.5 text-center text-sm font-semibold hover:bg-purple-700"
                                >
                                    View Project
                                </Link>
                            </div>

                        </div>
                    ))}

                </div>

                {filteredProjects.length === 0 && (
                    <div className="rounded-xl border border-gray-800 bg-[#141A29] py-16 text-center">
                        <h2 className="text-xl font-semibold">
                            No Projects Found
                        </h2>

                        <p className="mt-2 text-gray-400">
                            No projects available in this category.
                        </p>

                        <Link
                            to="/create-project"
                            className="mt-5 inline-block rounded-lg bg-purple-600 px-5 py-3 text-sm font-semibold hover:bg-purple-700"
                        >
                            Create Your First Project
                        </Link>
                    </div>
                )}

            </main>
        </div>
    )
}

export default MyProjects
