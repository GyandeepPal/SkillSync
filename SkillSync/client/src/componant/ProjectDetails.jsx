
import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import {
    addJoinRequest,
    getJoinRequestStatus
} from '../utils/requestStorage'

import { getProjects } from '../utils/projectStorage'

function ProjectDetails() {
    const { id } = useParams()

    const project = getProjects().find(
        item => String(item.id) === String(id)
    )

    const [requestStatus, setRequestStatus] = useState(() =>
        project ? getJoinRequestStatus(project.id) : null
    )

    if (!project) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B0F19] px-5 text-center text-white">
                <h1 className="mb-3 text-3xl font-bold">
                    Project Not Found
                </h1>

                <p className="mb-6 text-gray-400">
                    The project you are looking for does not exist.
                </p>

                <Link
                    to="/explore"
                    className="rounded-lg bg-purple-600 px-6 py-3 font-semibold transition hover:bg-purple-700"
                >
                    Explore Projects
                </Link>
            </div>
        )
    }

    const handleJoin = () => {
        const result = addJoinRequest(project)

        setRequestStatus(result.status)
    }

    const teamSize = Number(project.teamSize) || 1
    const currentMembers = Number(project.currentMembers) || 1

    const availablePositions = Math.max(
        0,
        teamSize - currentMembers
    )

    const capacityPercentage = Math.min(
        100,
        (currentMembers / teamSize) * 100
    )

    const skills = Array.isArray(project.skills)
        ? project.skills
        : []

    const positions = Array.isArray(project.positions)
        ? project.positions
        : []

    const members = Array.isArray(project.members)
        ? project.members
        : [
            {
                name: project.isMine ? 'You' : 'Project Creator',
                role: project.isMine ? 'Team Leader' : 'Team Member',
                initials: project.initials || 'PM'
            }
        ]

    const owner =
        project.owner || (project.isMine ? 'You' : 'Project Creator')

    const ownerInitials = owner
        .split(' ')
        .map(word => word[0])
        .join('')
        .toUpperCase()

    const displayStatus =
        project.status === 'Active'
            ? 'Recruiting'
            : project.status || 'Recruiting'

    return (
        <div className="min-h-screen bg-[#0B0F19] text-white">

            {/* Navbar */}
            <header className="flex items-center justify-between border-b border-gray-800 px-6 py-5 md:px-12">
                <Link
                    to="/dashboard"
                    className="text-2xl font-bold text-purple-400"
                >
                    SkillSync
                </Link>

                <Link
                    to="/explore"
                    className="text-sm text-gray-300 transition hover:text-purple-400"
                >
                    ← Back to Explore
                </Link>
            </header>

            <main className="mx-auto max-w-7xl px-5 py-10 md:px-10">

                {/* Project Heading */}
                <div className="mb-8 rounded-2xl border border-gray-800 bg-[#141A29] p-6 md:p-8">

                    <div className="mb-5 flex flex-wrap items-center gap-3">
                        <span className="rounded-full bg-purple-500/10 px-4 py-1.5 text-xs text-purple-400">
                            {project.category}
                        </span>

                        <span className="rounded-full bg-green-500/10 px-4 py-1.5 text-xs text-green-400">
                            {displayStatus}
                        </span>
                    </div>

                    <h1 className="mb-4 text-3xl font-bold md:text-4xl">
                        {project.title}
                    </h1>

                    <p className="max-w-3xl leading-7 text-gray-400">
                        {project.description}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-8 text-sm text-gray-400">
                        <span>
                            👥 {currentMembers}/{teamSize} Members
                        </span>

                        <span>
                            🕒 {project.duration || 'Not specified'}
                        </span>

                        <span>
                            💻 {project.availability || 'Flexible'}
                        </span>
                    </div>
                </div>

                <div className="grid gap-7 lg:grid-cols-3">

                    {/* Left Content */}
                    <div className="space-y-7 lg:col-span-2">

                        {/* About */}
                        <section className="rounded-2xl border border-gray-800 bg-[#141A29] p-6">
                            <h2 className="mb-4 text-xl font-bold">
                                About This Project
                            </h2>

                            <p className="leading-7 text-gray-400">
                                {project.longDescription || project.description}
                            </p>
                        </section>

                        {/* Skills */}
                        <section className="rounded-2xl border border-gray-800 bg-[#141A29] p-6">
                            <h2 className="mb-5 text-xl font-bold">
                                Required Skills
                            </h2>

                            {skills.length > 0 ? (
                                <div className="flex flex-wrap gap-3">
                                    {skills.map((skill, index) => (
                                        <span
                                            key={`${skill}-${index}`}
                                            className="rounded-lg border border-purple-500/20 bg-purple-500/10 px-4 py-2 text-sm text-purple-300"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-gray-400">
                                    No skills specified.
                                </p>
                            )}
                        </section>

                        {/* Positions */}
                        {positions.length > 0 && (
                            <section className="rounded-2xl border border-gray-800 bg-[#141A29] p-6">
                                <h2 className="mb-5 text-xl font-bold">
                                    Open Positions
                                </h2>

                                <div className="space-y-3">
                                    {positions.map((position, index) => (
                                        <div
                                            key={`${position}-${index}`}
                                            className="flex items-center justify-between rounded-lg border border-gray-800 bg-[#0B0F19] p-4"
                                        >
                                            <span className="text-sm font-medium">
                                                {position}
                                            </span>

                                            <span className="text-xs text-green-400">
                                                Open
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Members */}
                        <section className="rounded-2xl border border-gray-800 bg-[#141A29] p-6">
                            <h2 className="mb-5 text-xl font-bold">
                                Team Members
                            </h2>

                            <div className="space-y-4">
                                {members.map((member, index) => (
                                    <div
                                        key={`${member.name}-${index}`}
                                        className="flex items-center gap-4"
                                    >
                                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-600 font-bold">
                                            {member.initials ||
                                                member.name?.slice(0, 2).toUpperCase()}
                                        </div>

                                        <div>
                                            <h3 className="font-semibold">
                                                {member.name}
                                            </h3>

                                            <p className="mt-1 text-sm text-gray-400">
                                                {member.role}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Right Sidebar */}
                    <aside className="space-y-6">

                        {/* Join Project */}
                        <section className="rounded-2xl border border-gray-800 bg-[#141A29] p-6">
                            <h2 className="mb-3 text-xl font-bold">
                                Join This Project
                            </h2>

                            <p className="mb-5 text-sm leading-6 text-gray-400">
                                Interested in collaborating? Send a request to the project owner.
                            </p>

                            <div className="mb-5 rounded-lg bg-[#0B0F19] p-4">
                                <div className="mb-2 flex justify-between text-sm">
                                    <span className="text-gray-400">
                                        Team Capacity
                                    </span>

                                    <span>
                                        {currentMembers}/{teamSize}
                                    </span>
                                </div>

                                <div className="h-2 overflow-hidden rounded-full bg-gray-700">
                                    <div
                                        className="h-full rounded-full bg-purple-500"
                                        style={{
                                            width: `${capacityPercentage}%`
                                        }}
                                    />
                                </div>

                                <p className="mt-2 text-xs text-gray-500">
                                    {availablePositions} position(s) available
                                </p>
                            </div>

                            <button
                                onClick={handleJoin}
                                disabled={
                                    Boolean(requestStatus) ||
                                    availablePositions <= 0 ||
                                    project.isMine
                                }
                                className={`w-full rounded-lg py-3 font-semibold transition ${
                                    requestStatus
                                        ? 'cursor-not-allowed bg-green-600/20 text-green-400'
                                        : availablePositions <= 0 || project.isMine
                                            ? 'cursor-not-allowed bg-gray-700 text-gray-400'
                                            : 'bg-purple-600 hover:bg-purple-700'
                                }`}
                            >
                                {project.isMine
                                    ? 'Your Project'
                                    : requestStatus === 'Accepted'
                                        ? '✓ Request Accepted'
                                        : requestStatus === 'Pending'
                                            ? '✓ Request Sent'
                                            : availablePositions <= 0
                                                ? 'Team Full'
                                                : 'Request to Join →'}
                            </button>

                            {requestStatus && (
                                <p className="mt-3 text-center text-xs text-green-400">
                                    Your request status: {requestStatus}
                                </p>
                            )}
                        </section>

                        {/* Owner */}
                        <section className="rounded-2xl border border-gray-800 bg-[#141A29] p-6">
                            <h2 className="mb-5 text-lg font-bold">
                                Project Owner
                            </h2>

                            <div className="flex items-center gap-3">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-600 font-bold">
                                    {ownerInitials}
                                </div>

                                <div>
                                    <h3 className="font-semibold">
                                        {owner}
                                    </h3>

                                    <p className="text-xs text-gray-400">
                                        Project Creator
                                    </p>
                                </div>
                            </div>

                            <div className="mt-5 border-t border-gray-800 pt-4">
                                <p className="text-sm text-gray-400">
                                    College
                                </p>

                                <p className="mt-1 text-sm">
                                    {project.college || 'RGPV University'}
                                </p>
                            </div>
                        </section>

                    </aside>
                </div>
            </main>
        </div>
    )
}

export default ProjectDetails
