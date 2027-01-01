
import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import {
    addJoinRequest,
    getJoinRequestStatus
} from '../utils/requestStorage'

import { getProjects } from '../utils/projectStorage'

function ProjectDetails() {
    const { id } = useParams()

    const [project, setProject] = useState(() =>
        getProjects().find(item => String(item.id) === String(id))
    )

    const [requestStatus, setRequestStatus] = useState(() =>
        project ? getJoinRequestStatus(project.id) : null
    )

    if (!project) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-[#F5F7FA] px-5 text-center text-[#172033]">
                <h1 className="mb-3 text-3xl font-bold">
                    Project Not Found
                </h1>

                <p className="mb-6 text-gray-500">
                    The project you are looking for does not exist.
                </p>

                <Link
                    to="/explore"
                    className="rounded-lg bg-[#0F766E] px-6 py-3 font-semibold text-white hover:bg-[#115E59]"
                >
                    Explore Projects
                </Link>
            </div>
        )
    }

    const teamSize = Number(project.teamSize) || 1

    const currentMembers = Number(
        project.currentMembers ?? project.members ?? 1
    )

    const isFull = currentMembers >= teamSize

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

    const handleJoin = () => {
        // Refresh latest project data before sending request
        const latestProject = getProjects().find(
            item => String(item.id) === String(id)
        )

        if (!latestProject) return

        const latestMembers = Number(
            latestProject.currentMembers ?? latestProject.members ?? 1
        )

        const latestTeamSize = Number(latestProject.teamSize) || 1

        if (latestMembers >= latestTeamSize) {
            setProject(latestProject)
            alert('Sorry! This team is already full.')
            return
        }

        const result = addJoinRequest(latestProject)

        setRequestStatus(result.status)

        if (result.success) {
            alert('Join request sent successfully!')
        } else if (result.status) {
            alert('You have already sent a request.')
        }
    }

    const displayStatus = isFull
        ? 'Team Full'
        : project.status === 'Active'
            ? 'Recruiting'
            : project.status || 'Recruiting'

    return (
        <div className="min-h-screen bg-[#F5F7FA] text-[#172033]">

            {/* Navbar */}
            <header className="flex items-center justify-between border-b border-[#E5EAF0] bg-white px-6 py-5 md:px-12">

                <Link
                    to="/dashboard"
                    className="text-2xl font-bold text-[#0F766E]"
                >
                    SkillSync
                </Link>

                <Link
                    to="/explore"
                    className="text-sm font-medium text-gray-500 hover:text-[#0F766E]"
                >
                    ← Back to Explore
                </Link>

            </header>

            <main className="mx-auto max-w-7xl px-5 py-10 md:px-10">

                {/* Project Heading */}
                <div className="mb-8 rounded-2xl border border-[#E5EAF0] bg-white p-6 md:p-8">

                    <div className="mb-5 flex flex-wrap items-center gap-3">

                        <span className="rounded-full bg-[#DBEAFE] px-4 py-1.5 text-xs font-medium text-[#1D4ED8]">
                            {project.category}
                        </span>

                        <span className={`rounded-full px-4 py-1.5 text-xs font-medium ${
                            isFull
                                ? 'bg-red-50 text-red-600'
                                : 'bg-green-50 text-green-700'
                        }`}>
                            {displayStatus}
                        </span>

                    </div>

                    <h1 className="mb-4 text-3xl font-bold md:text-4xl">
                        {project.title}
                    </h1>

                    <p className="max-w-3xl leading-7 text-gray-500">
                        {project.description}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-8 text-sm text-gray-500">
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
                        <section className="rounded-2xl border border-[#E5EAF0] bg-white p-6">
                            <h2 className="mb-4 text-xl font-bold">
                                About This Project
                            </h2>

                            <p className="leading-7 text-gray-500">
                                {project.longDescription || project.description}
                            </p>
                        </section>

                        {/* Skills */}
                        <section className="rounded-2xl border border-[#E5EAF0] bg-white p-6">
                            <h2 className="mb-5 text-xl font-bold">
                                Required Skills
                            </h2>

                            {skills.length > 0 ? (
                                <div className="flex flex-wrap gap-3">
                                    {skills.map((skill, index) => (
                                        <span
                                            key={`${skill}-${index}`}
                                            className="rounded-lg bg-[#DBEAFE] px-4 py-2 text-sm text-[#1D4ED8]"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-gray-500">
                                    No skills specified.
                                </p>
                            )}
                        </section>

                        {/* Positions */}
                        {positions.length > 0 && (
                            <section className="rounded-2xl border border-[#E5EAF0] bg-white p-6">
                                <h2 className="mb-5 text-xl font-bold">
                                    Open Positions
                                </h2>

                                <div className="space-y-3">
                                    {positions.map((position, index) => (
                                        <div
                                            key={`${position}-${index}`}
                                            className="flex items-center justify-between rounded-lg border border-[#E5EAF0] bg-[#F8FAFC] p-4"
                                        >
                                            <span className="text-sm font-medium">
                                                {position}
                                            </span>

                                            <span className="text-xs text-green-700">
                                                Open
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Members */}
                        <section className="rounded-2xl border border-[#E5EAF0] bg-white p-6">
                            <h2 className="mb-5 text-xl font-bold">
                                Team Members
                            </h2>

                            <div className="space-y-4">
                                {members.map((member, index) => (
                                    <div
                                        key={`${member.name}-${index}`}
                                        className="flex items-center gap-4"
                                    >
                                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#CCFBF1] font-bold text-[#0F766E]">
                                            {member.initials ||
                                                member.name?.slice(0, 2).toUpperCase()}
                                        </div>

                                        <div>
                                            <h3 className="font-semibold">
                                                {member.name}
                                            </h3>

                                            <p className="mt-1 text-sm text-gray-500">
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
                        <section className="rounded-2xl border border-[#E5EAF0] bg-white p-6">

                            <h2 className="mb-3 text-xl font-bold">
                                Join This Project
                            </h2>

                            <p className="mb-5 text-sm leading-6 text-gray-500">
                                Interested in collaborating? Send a request to the project owner.
                            </p>

                            <div className="mb-5 rounded-lg bg-[#F5F7FA] p-4">

                                <div className="mb-2 flex justify-between text-sm">
                                    <span className="text-gray-500">
                                        Team Capacity
                                    </span>

                                    <span className="font-semibold">
                                        {currentMembers}/{teamSize}
                                    </span>
                                </div>

                                <div className="h-2 overflow-hidden rounded-full bg-gray-200">
                                    <div
                                        className="h-full rounded-full bg-[#0F766E]"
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
                                    isFull ||
                                    project.isMine
                                }
                                className={`w-full rounded-lg py-3 font-semibold transition ${
                                    requestStatus === 'Accepted'
                                        ? 'cursor-not-allowed bg-green-50 text-green-700'
                                        : requestStatus === 'Pending'
                                            ? 'cursor-not-allowed bg-blue-50 text-blue-700'
                                            : isFull || project.isMine
                                                ? 'cursor-not-allowed bg-gray-200 text-gray-500'
                                                : 'bg-[#0F766E] text-white hover:bg-[#115E59]'
                                }`}
                            >
                                {project.isMine
                                    ? 'Your Project'
                                    : requestStatus === 'Accepted'
                                        ? '✓ Request Accepted'
                                        : requestStatus === 'Pending'
                                            ? '✓ Request Sent'
                                            : isFull
                                                ? 'Team Full'
                                                : 'Request to Join →'}
                            </button>

                            {requestStatus && (
                                <p className="mt-3 text-center text-xs text-gray-500">
                                    Your request status: {requestStatus}
                                </p>
                            )}

                        </section>

                        {/* Owner */}
                        <section className="rounded-2xl border border-[#E5EAF0] bg-white p-6">

                            <h2 className="mb-5 text-lg font-bold">
                                Project Owner
                            </h2>

                            <div className="flex items-center gap-3">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#CCFBF1] font-bold text-[#0F766E]">
                                    {ownerInitials}
                                </div>

                                <div>
                                    <h3 className="font-semibold">
                                        {owner}
                                    </h3>

                                    <p className="text-xs text-gray-500">
                                        Project Creator
                                    </p>
                                </div>
                            </div>

                            <div className="mt-5 border-t border-[#E5EAF0] pt-4">
                                <p className="text-sm text-gray-500">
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
