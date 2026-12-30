
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

import {
    FaSearch, FaFilter, FaUsers, FaClock,
    FaCode, FaArrowRight, FaPlus
} from 'react-icons/fa'

import { getProjects } from '../utils/projectStorage'
import {
    addJoinRequest,
    getJoinRequestStatus
} from '../utils/requestStorage'

const categories = [
    'All Projects',
    'Web Development',
    'AI / ML',
    'App Development',
    'Data Science',
    'Blockchain',
    'Other'
]

function Explore() {
    const [projects] = useState(() => getProjects())
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('All Projects')
    const [requestUpdates, setRequestUpdates] = useState({})

    const filteredProjects = projects.filter(project => {
        const searchText = search.toLowerCase()

        const matchesSearch =
            project.title.toLowerCase().includes(searchText) ||
            project.skills.some(skill =>
                skill.toLowerCase().includes(searchText)
            )

        const matchesCategory =
            category === 'All Projects' ||
            project.category === category

        return matchesSearch && matchesCategory
    })

    const handleJoin = (project) => {
        const result = addJoinRequest(project)

        setRequestUpdates(prev => ({
            ...prev,
            [project.id]: result.status
        }))
    }

    const getRequestStatus = (project) => {
        if (requestUpdates[project.id]) {
            return requestUpdates[project.id]
        }

        return getJoinRequestStatus(project.id)
    }

    return (
        <div className="min-h-screen flex bg-[#0f1117] text-white">

            {/* Sidebar */}
            <aside className="w-[245px] min-h-screen bg-[#171a23] border-r border-[#292d38] p-6 flex flex-col shrink-0 max-md:hidden">

                <h1 className="text-2xl font-extrabold mb-12 ml-3">
                    <span className="text-violet-400">Skill</span>Sync
                </h1>

                <p className="text-[11px] text-gray-500 font-bold tracking-[2px] mb-4 ml-3">
                    MENU
                </p>

                <Link to="/dashboard" className="flex items-center gap-3 p-3 rounded-lg text-gray-400 hover:bg-[#30264b] hover:text-violet-300">
                    <FaCode /> Dashboard
                </Link>

                <Link to="/explore" className="flex items-center gap-3 p-3 rounded-lg bg-[#30264b] text-violet-300">
                    <FaSearch /> Explore Projects
                </Link>

                <Link to="/profile" className="flex items-center gap-3 p-3 rounded-lg text-gray-400 hover:bg-[#30264b] hover:text-violet-300">
                    <FaUsers /> My Profile
                </Link>

                <Link to="/" className="flex items-center gap-3 p-3 rounded-lg text-gray-400 hover:bg-[#30264b] hover:text-violet-300">
                    <FaArrowRight /> Home
                </Link>

                <div className="mt-auto border-t border-[#303440] pt-5 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-violet-700 grid place-items-center font-bold">
                        GD
                    </div>

                    <div>
                        <h4 className="text-xs font-semibold">Student Account</h4>
                        <p className="text-[11px] text-gray-500">Student</p>
                    </div>
                </div>

            </aside>

            {/* Main Content */}
            <main className="flex-1 min-w-0 p-8 max-md:p-4">

                <header className="flex justify-between items-center mb-8">
                    <div>
                        <p className="text-xs text-gray-500 mb-2">
                            Dashboard / Explore
                        </p>

                        <h2 className="text-2xl font-bold">
                            Explore Projects
                        </h2>
                    </div>

                    <Link to="/dashboard" className="text-sm text-violet-400 flex items-center gap-2">
                        Dashboard <FaArrowRight />
                    </Link>
                </header>

                {/* Welcome */}
                <section className="bg-gradient-to-r from-[#282044] via-[#24243b] to-[#202b3b] border border-[#3d3459] rounded-2xl p-8 mb-8 flex justify-between items-center">
                    <div>
                        <span className="text-[10px] text-violet-300 font-bold tracking-[2px]">
                            DISCOVER & COLLABORATE
                        </span>

                        <h1 className="text-3xl max-md:text-xl font-bold my-3">
                            Find Projects. Build Together.
                        </h1>

                        <p className="text-sm text-gray-300 max-w-xl leading-7">
                            Discover exciting projects, connect with talented students
                            and turn your ideas into reality.
                        </p>
                    </div>

                    <FaUsers className="text-6xl text-violet-400 mr-5 max-md:hidden" />
                </section>

                {/* Search */}
                <section className="flex gap-4 mb-7 max-sm:flex-col">
                    <div className="flex-1 h-12 bg-[#1b1e28] border border-[#303440] rounded-lg flex items-center gap-3 px-4">
                        <FaSearch className="text-gray-400" />

                        <input
                            type="text"
                            placeholder="Search projects or skills..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className="w-full bg-transparent outline-none text-white text-sm placeholder:text-gray-500"
                        />
                    </div>

                    <Link
                        to="/create-project"
                        className="bg-violet-600 hover:bg-violet-700 px-5 py-3 rounded-lg flex items-center justify-center gap-2 font-semibold text-sm"
                    >
                        <FaPlus /> Create Project
                    </Link>
                </section>

                {/* Categories */}
                <section className="mb-8">
                    <div className="flex items-center gap-2 mb-4 text-sm">
                        <FaFilter className="text-violet-400" />
                        Categories
                    </div>

                    <div className="flex flex-wrap gap-3">
                        {categories.map(item => (
                            <button
                                key={item}
                                onClick={() => setCategory(item)}
                                className={`px-4 py-2 rounded-full border text-xs transition-colors ${
                                    category === item
                                        ? 'bg-[#352653] text-violet-300 border-violet-500'
                                        : 'bg-[#1b1e28] text-gray-400 border-[#303440] hover:border-violet-500'
                                }`}
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                </section>

                {/* Projects */}
                <section>
                    <div className="mb-5">
                        <h2 className="text-xl font-bold mb-1">
                            Available Projects
                        </h2>

                        <p className="text-xs text-gray-500">
                            {filteredProjects.length} projects found
                        </p>
                    </div>

                    <div className="grid grid-cols-3 gap-5 max-xl:grid-cols-2 max-md:grid-cols-1">

                        {filteredProjects.map(project => {
                            const requestStatus = getRequestStatus(project)

                            return (
                                <article
                                    key={project.id}
                                    className="bg-[#1b1e28] border border-[#303440] rounded-xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500"
                                >

                                    <div className="flex justify-between items-center mb-5">
                                        <div className="w-11 h-11 rounded-xl bg-[#352653] text-violet-300 grid place-items-center font-bold">
                                            {project.initials}
                                        </div>

                                        <span className="bg-green-950 text-green-400 px-3 py-1 rounded-full text-[10px]">
                                            {project.currentMembers >= project.teamSize
                                                ? 'Full'
                                                : 'Open'}
                                        </span>
                                    </div>

                                    <span className="text-[11px] text-violet-400">
                                        {project.category}
                                    </span>

                                    <h3 className="text-lg font-semibold my-2">
                                        {project.title}
                                    </h3>

                                    <p className="text-xs text-gray-400 leading-6 min-h-[72px]">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 my-4">
                                        {project.skills.map(skill => (
                                            <span
                                                key={skill}
                                                className="bg-[#292d39] text-gray-300 px-2 py-1 rounded text-[10px]"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex justify-between gap-2 border-t border-[#303440] pt-4 text-[10px] text-gray-400">
                                        <span className="flex items-center gap-2">
                                            <FaUsers className="text-violet-400" />
                                            {project.currentMembers || project.members} Members
                                        </span>

                                        <span className="flex items-center gap-2">
                                            <FaClock className="text-violet-400" />
                                            {project.duration}
                                        </span>
                                    </div>

                                    <div className="mt-5 flex gap-3">

                                        <button
                                            disabled={Boolean(requestStatus) || project.currentMembers >= project.teamSize}
                                            onClick={() => handleJoin(project)}
                                            className={`flex-1 h-10 rounded-lg border text-xs font-semibold flex justify-center items-center gap-2 transition-colors ${
                                                requestStatus
                                                    ? 'bg-green-950 border-green-700 text-green-400 cursor-not-allowed'
                                                    : project.currentMembers >= project.teamSize
                                                        ? 'bg-gray-800 border-gray-700 text-gray-500 cursor-not-allowed'
                                                        : 'bg-[#352653] border-violet-500 text-violet-300 hover:bg-violet-600 hover:text-white'
                                            }`}
                                        >
                                            {requestStatus === 'Accepted'
                                                ? 'Accepted'
                                                : requestStatus === 'Pending'
                                                    ? 'Request Sent'
                                                    : project.currentMembers >= project.teamSize
                                                        ? 'Team Full'
                                                        : <>Join Project <FaArrowRight /></>}
                                        </button>

                                        <Link
                                            to={`/project/${project.id}`}
                                            className="flex-1 h-10 rounded-lg bg-purple-600 text-xs font-semibold flex justify-center items-center hover:bg-purple-700"
                                        >
                                            View Details
                                        </Link>

                                    </div>

                                </article>
                            )
                        })}

                    </div>

                    {filteredProjects.length === 0 && (
                        <div className="text-center py-16 text-gray-400">
                            <FaSearch className="mx-auto text-3xl mb-4" />

                            <h3 className="text-white font-semibold mb-2">
                                No projects found
                            </h3>

                            <p className="text-sm">
                                Try another search or category.
                            </p>
                        </div>
                    )}
                </section>

            </main>
        </div>
    )
}

export default Explore
