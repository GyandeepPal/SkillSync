
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './Requests.css'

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

    const getStatusClass = (status) => {
        if (status === 'Accepted') return 'status-accepted'
        if (status === 'Rejected') return 'status-rejected'
        return 'status-pending'
    }

    return (
        <div className="Requests">

            {/* Navbar */}
            <header className="requests-navbar">
                <div className="requests-navbar-inner">

                    <Link to="/dashboard" className="requests-brand">
                        <span className="requests-brand-icon">SS</span>
                        SkillSync
                    </Link>

                    <Link to="/dashboard" className="requests-back-link">
                        <FaArrowLeft />
                        Dashboard
                    </Link>

                </div>
            </header>

            <main className="requests-container">

                {/* Page Heading */}
                <div className="requests-heading">
                    <div>
                        <span className="requests-eyebrow">
                            YOUR WORKSPACE
                        </span>

                        <h1>Team Collaboration</h1>

                        <p>
                            Manage your project invitations and collaboration requests.
                        </p>
                    </div>
                </div>

                {/* Statistics */}
                <section className="requests-stats">

                    <div className="request-stat-card">
                        <div className="request-stat-icon icon-blue">
                            <FaEnvelope />
                        </div>

                        <p>Received Requests</p>

                        <h2>
                            {String(receivedRequests.length).padStart(2, '0')}
                        </h2>
                    </div>

                    <div className="request-stat-card">
                        <div className="request-stat-icon icon-orange">
                            <FaClock />
                        </div>

                        <p>Pending Requests</p>

                        <h2>
                            {String(pendingCount).padStart(2, '0')}
                        </h2>
                    </div>

                    <div className="request-stat-card">
                        <div className="request-stat-icon icon-green">
                            <FaCheck />
                        </div>

                        <p>Accepted Requests</p>

                        <h2>
                            {String(acceptedCount).padStart(2, '0')}
                        </h2>
                    </div>

                </section>

                {/* Request Content */}
                <section className="requests-panel">

                    <div className="requests-panel-heading">
                        <div>
                            <h2>Your Requests</h2>
                            <p>Track and manage your team collaborations.</p>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="requests-tabs">

                        <button
                            className={activeTab === 'Received' ? 'active' : ''}
                            onClick={() => setActiveTab('Received')}
                        >
                            <FaEnvelope />
                            Received
                            <span>{receivedRequests.length}</span>
                        </button>

                        <button
                            className={activeTab === 'Sent' ? 'active' : ''}
                            onClick={() => setActiveTab('Sent')}
                        >
                            <FaPaperPlane />
                            Sent
                            <span>{sentRequests.length}</span>
                        </button>

                    </div>

                    {/* Request List */}
                    <div className="requests-list">

                        {visibleRequests.length > 0 ? (

                            visibleRequests.map(request => (

                                <article
                                    className="request-card"
                                    key={request.id}
                                >

                                    <div className="request-user-info">

                                        <div className="request-avatar">
                                            {request.initials || request.name?.charAt(0)}
                                        </div>

                                        <div className="request-user-details">

                                            <h3>{request.name}</h3>

                                            <p className="request-college">
                                                {request.college}
                                            </p>

                                            <p className="request-project">
                                                Project:
                                                <strong> {request.projectTitle}</strong>
                                            </p>

                                            <div className="request-skills">
                                                {(request.skills || []).map((skill, index) => (
                                                    <span key={`${skill}-${index}`}>
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>

                                        </div>

                                    </div>

                                    <div className="request-actions">

                                        <span className={`request-status ${getStatusClass(request.status)}`}>
                                            {request.status}
                                        </span>

                                        {activeTab === 'Received' &&
                                            request.status === 'Pending' && (
                                                <div className="request-action-buttons">

                                                    <button
                                                        className="accept-btn"
                                                        onClick={() => handleUpdate(request.id, 'Accepted')}
                                                    >
                                                        <FaCheck />
                                                        Accept
                                                    </button>

                                                    <button
                                                        className="reject-btn"
                                                        onClick={() => handleUpdate(request.id, 'Rejected')}
                                                    >
                                                        <FaTimes />
                                                        Reject
                                                    </button>

                                                </div>
                                            )}

                                    </div>

                                </article>

                            ))

                        ) : (

                            <div className="requests-empty">

                                <div className="empty-request-icon">
                                    {activeTab === 'Received'
                                        ? <FaUsers />
                                        : <FaPaperPlane />}
                                </div>

                                <h3>No {activeTab} Requests</h3>

                                <p>
                                    {activeTab === 'Received'
                                        ? 'You have no received requests right now.'
                                        : 'Your sent project requests will appear here.'}
                                </p>

                                <Link to="/explore">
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
