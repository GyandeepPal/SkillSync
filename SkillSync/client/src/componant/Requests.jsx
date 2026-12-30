
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

import {
    FaArrowLeft,
    FaCheck,
    FaTimes,
    FaClock,
    FaUsers,
    FaEnvelope,
    FaPaperPlane
} from 'react-icons/fa'

import {
    getRequests,
    updateRequestStatus
} from '../utils/requestStorage'

function Requests() {

    const [activeTab, setActiveTab] = useState('Received')
    const [requests, setRequests] = useState(getRequests)

    const receivedRequests = requests.filter(
        request => request.type === 'received'
    )

    const sentRequests = requests.filter(
        request => request.type === 'sent'
    )

    const pendingCount = receivedRequests.filter(
        request => request.status === 'Pending'
    ).length

    const acceptedCount = receivedRequests.filter(
        request => request.status === 'Accepted'
    ).length

    const handleUpdate = (id, status) => {
        const updatedRequests = updateRequestStatus(id, status)
        setRequests(updatedRequests)
    }

    const visibleRequests =
        activeTab === 'Received'
            ? receivedRequests
            : sentRequests

    const getStatusStyle = (status) => {
        if (status === 'Accepted') {
            return 'bg-green-500/10 text-green-400'
        }

        if (status === 'Rejected') {
            return 'bg-red-500/10 text-red-400'
        }

        return 'bg-yellow-500/10 text-yellow-400'
    }

    return (
        <div className="min-h-screen bg-[#0B0F19] text-white">

            {/* Header */}
            <header className="flex items-center justify-between border-b border-gray-800 px-5 py-5 md:px-12">

                <Link
                    to="/dashboard"
                    className="text-2xl font-bold text-purple-400"
                >
                    SkillSync
                </Link>

                <Link
                    to="/dashboard"
                    className="flex items-center gap-2 text-sm text-gray-400 transition hover:text-purple-400"
                >
                    <FaArrowLeft /> Dashboard
                </Link>

            </header>

            <main className="mx-auto max-w-7xl px-5 py-10 md:px-10">

                {/* Heading */}
                <div className="mb-8">

                    <h1 className="text-3xl font-bold md:text-4xl">
                        Team Collaboration
                    </h1>

                    <p className="mt-3 text-gray-400">
                        Manage your project invitations and collaboration requests.
                    </p>

                </div>

                {/* Statistics */}
                <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                    <div className="rounded-xl border border-gray-800 bg-[#141A29] p-6">
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400">
                            <FaEnvelope />
                        </div>

                        <p className="text-sm text-gray-400">
                            Received Requests
                        </p>

                        <h2 className="mt-2 text-3xl font-bold">
                            {receivedRequests.length.toString().padStart(2, '0')}
                        </h2>
                    </div>

                    <div className="rounded-xl border border-gray-800 bg-[#141A29] p-6">
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-yellow-500/10 text-yellow-400">
                            <FaClock />
                        </div>

                        <p className="text-sm text-gray-400">
                            Pending Requests
                        </p>

                        <h2 className="mt-2 text-3xl font-bold">
                            {pendingCount.toString().padStart(2, '0')}
                        </h2>
                    </div>

                    <div className="rounded-xl border border-gray-800 bg-[#141A29] p-6">
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-green-500/10 text-green-400">
                            <FaCheck />
                        </div>

                        <p className="text-sm text-gray-400">
                            Accepted Requests
                        </p>

                        <h2 className="mt-2 text-3xl font-bold">
                            {acceptedCount.toString().padStart(2, '0')}
                        </h2>
                    </div>

                </div>

                {/* Request Section */}
                <section className="rounded-2xl border border-gray-800 bg-[#141A29] p-5 md:p-7">

                    {/* Tabs */}
                    <div className="mb-7 flex gap-6 border-b border-gray-800">

                        <button
                            onClick={() => setActiveTab('Received')}
                            className={`border-b-2 pb-4 text-sm font-semibold transition ${
                                activeTab === 'Received'
                                    ? 'border-purple-500 text-purple-400'
                                    : 'border-transparent text-gray-400 hover:text-white'
                            }`}
                        >
                            Received ({receivedRequests.length})
                        </button>

                        <button
                            onClick={() => setActiveTab('Sent')}
                            className={`border-b-2 pb-4 text-sm font-semibold transition ${
                                activeTab === 'Sent'
                                    ? 'border-purple-500 text-purple-400'
                                    : 'border-transparent text-gray-400 hover:text-white'
                            }`}
                        >
                            Sent ({sentRequests.length})
                        </button>

                    </div>

                    {/* Request Cards */}
                    <div className="space-y-5">

                        {visibleRequests.length > 0 ? (

                            visibleRequests.map(request => (

                                <div
                                    key={request.id}
                                    className="rounded-xl border border-gray-800 bg-[#0B0F19] p-5 transition hover:border-purple-500/40"
                                >

                                    <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

                                        {/* User Info */}
                                        <div className="flex items-start gap-4">

                                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-purple-600 font-bold">
                                                {request.initials}
                                            </div>

                                            <div>

                                                <h3 className="font-semibold">
                                                    {request.name}
                                                </h3>

                                                <p className="mt-1 text-sm text-gray-400">
                                                    {request.college}
                                                </p>

                                                <p className="mt-3 text-sm text-gray-300">
                                                    Project: {request.projectTitle}
                                                </p>

                                                <div className="mt-3 flex flex-wrap gap-2">

                                                    {request.skills.map(skill => (
                                                        <span
                                                            key={skill}
                                                            className="rounded-md bg-purple-500/10 px-3 py-1 text-xs text-purple-300"
                                                        >
                                                            {skill}
                                                        </span>
                                                    ))}

                                                </div>

                                            </div>

                                        </div>

                                        {/* Status and Actions */}
                                        <div className="flex flex-wrap items-center gap-3">

                                            <span
                                                className={`rounded-full px-4 py-2 text-xs font-semibold ${getStatusStyle(request.status)}`}
                                            >
                                                {request.status}
                                            </span>

                                            {activeTab === 'Received' &&
                                                request.status === 'Pending' && (

                                                    <>
                                                        <button
                                                            onClick={() => handleUpdate(request.id, 'Accepted')}
                                                            className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold transition hover:bg-green-700"
                                                        >
                                                            <FaCheck /> Accept
                                                        </button>

                                                        <button
                                                            onClick={() => handleUpdate(request.id, 'Rejected')}
                                                            className="flex items-center gap-2 rounded-lg bg-red-600/20 px-4 py-2 text-sm font-semibold text-red-400 transition hover:bg-red-600 hover:text-white"
                                                        >
                                                            <FaTimes /> Reject
                                                        </button>
                                                    </>

                                                )}

                                        </div>

                                    </div>

                                </div>

                            ))

                        ) : (

                            <div className="py-16 text-center">

                                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-purple-500/10 text-2xl text-purple-400">
                                    {activeTab === 'Received'
                                        ? <FaUsers />
                                        : <FaPaperPlane />}
                                </div>

                                <h3 className="text-lg font-semibold">
                                    No {activeTab} Requests
                                </h3>

                                <p className="mt-2 text-sm text-gray-400">
                                    {activeTab === 'Received'
                                        ? 'You have no received requests right now.'
                                        : 'Your sent project requests will appear here.'}
                                </p>

                                <Link
                                    to="/explore"
                                    className="mt-5 inline-block rounded-lg bg-purple-600 px-5 py-3 text-sm font-semibold transition hover:bg-purple-700"
                                >
                                    Explore Projects
                                </Link>

                            </div>

                        )}

                    </div>

                </section>

            </main>

        </div>
    )
}

export default Requests
