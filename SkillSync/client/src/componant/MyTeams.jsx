
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './MyTeams.css'

import {
    FaUsers,
    FaTimes,
    FaCopy,
    FaExternalLinkAlt,
    FaUser,
    FaCheck,
    FaFolder,
    FaUserFriends,
    FaLayerGroup
} from 'react-icons/fa'

import { getProjects } from '../utils/projectStorage'
import { getRequests } from '../utils/requestStorage'
import { getProfile } from '../utils/profileStorage'

function MyTeams() {

    const [selectedTeam, setSelectedTeam] = useState(null)
    const [inviteTeam, setInviteTeam] = useState(null)
    const [copied, setCopied] = useState(false)

    const projects = getProjects()
    const requests = getRequests()
    const profile = getProfile()

    const myProjects = projects.filter(project => project.isMine)

    const acceptedRequests = requests.filter(
        request =>
            request.type === 'sent' &&
            request.status === 'Accepted'
    )

    const joinedProjects = acceptedRequests
        .map(request =>
            projects.find(
                project => String(project.id) === String(request.projectId)
            )
        )
        .filter(Boolean)

    const allTeams = [...myProjects, ...joinedProjects]

    const teams = allTeams.filter(
        (team, index, self) =>
            index === self.findIndex(
                item => String(item.id) === String(team.id)
            )
    )

    const activeTeams = teams.filter(
        team => team.status === 'Active'
    ).length

    const totalMembers = teams.reduce(
        (total, team) =>
            total + Number(team.currentMembers ?? team.members ?? 1),
        0
    )

    const getStatusClass = status => {
        switch (status) {
            case 'Active':
                return 'team-status-active'
            case 'Recruiting':
            case 'Pending':
                return 'team-status-pending'
            case 'Completed':
                return 'team-status-completed'
            default:
                return 'team-status-default'
        }
    }

    const getInitials = name => {
        if (!name) return 'TM'

        return name
            .split(' ')
            .map(word => word[0])
            .join('')
            .substring(0, 2)
            .toUpperCase()
    }

    const handleInvite = team => {
        setInviteTeam(team)
        setCopied(false)
    }

    const copyInviteLink = async () => {
        if (!inviteTeam) return

        const link = `${window.location.origin}/project/${inviteTeam.id}`

        try {
            await navigator.clipboard.writeText(link)
            setCopied(true)
        } catch (error) {
            alert(`Copy this link: ${link}`)
        }
    }

    const getLeader = team =>
        team.owner || (team.isMine ? profile.name : 'Team Leader')

    const getMemberCount = team =>
        Number(team.currentMembers ?? team.members ?? 1)

    return (
        <div className="MyTeams">

            {/* Navbar */}
            <header className="teams-navbar">
                <div className="teams-navbar-inner">

                    <Link to="/dashboard" className="teams-brand">
                        <span>SS</span>
                        SkillSync
                    </Link>

                    <nav className="teams-nav">
                        <Link to="/dashboard">Dashboard</Link>
                        <Link to="/explore">Explore Projects</Link>
                        <Link to="/profile" className="teams-profile-link">
                            My Profile
                        </Link>
                    </nav>

                </div>
            </header>

            <main className="teams-container">

                {/* Heading */}
                <section className="teams-heading">

                    <div>
                        <span className="teams-eyebrow">
                            COLLABORATION SPACE
                        </span>

                        <h1>My Teams</h1>

                        <p>
                            Connect with your teammates and build amazing projects.
                        </p>
                    </div>

                    <Link to="/explore" className="teams-find-btn">
                        <FaUsers />
                        Find Teammates
                    </Link>

                </section>

                {/* Stats */}
                <section className="teams-stats">

                    <div className="team-stat-card">
                        <div className="team-stat-icon blue">
                            <FaLayerGroup />
                        </div>
                        <p>Total Teams</p>
                        <h2>{String(teams.length).padStart(2, '0')}</h2>
                    </div>

                    <div className="team-stat-card">
                        <div className="team-stat-icon green">
                            <FaFolder />
                        </div>
                        <p>Active Teams</p>
                        <h2>{String(activeTeams).padStart(2, '0')}</h2>
                    </div>

                    <div className="team-stat-card">
                        <div className="team-stat-icon teal">
                            <FaUserFriends />
                        </div>
                        <p>Total Members</p>
                        <h2>{String(totalMembers).padStart(2, '0')}</h2>
                    </div>

                </section>

                {/* Team List */}
                <section className="teams-section">

                    <div className="teams-section-heading">
                        <div>
                            <h2>Your Teams</h2>
                            <p>Teams you have created or joined.</p>
                        </div>

                        <span>{teams.length} Teams</span>
                    </div>

                    {teams.length === 0 ? (

                        <div className="teams-empty">

                            <div className="teams-empty-icon">
                                <FaUsers />
                            </div>

                            <h3>No Teams Yet</h3>

                            <p>
                                Create a project or join an existing team to get started.
                            </p>

                            <Link to="/explore">
                                Explore Projects
                            </Link>

                        </div>

                    ) : (

                        <div className="teams-grid">

                            {teams.map(team => {

                                const teamSkills = team.skills || []
                                const memberCount = getMemberCount(team)
                                const leader = getLeader(team)

                                return (
                                    <article className="team-card" key={team.id}>

                                        <div className="team-card-top">

                                            <div className="team-card-icon">
                                                <FaUsers />
                                            </div>

                                            <span className={`team-status ${getStatusClass(team.status)}`}>
                                                {team.status || 'Active'}
                                            </span>

                                        </div>

                                        <h3>{team.title || team.name}</h3>

                                        <p className="team-category">
                                            {team.category || 'Project'}
                                        </p>

                                        <div className="team-member-info">

                                            <p>Team Members</p>

                                            <div className="team-avatars">

                                                <div className="team-avatar team-avatar-main">
                                                    {getInitials(profile.name)}
                                                </div>

                                                {Array.from({
                                                    length: Math.max(0, Math.min(memberCount - 1, 4))
                                                }).map((_, index) => (
                                                    <div
                                                        key={index}
                                                        className="team-avatar team-avatar-other"
                                                    >
                                                        <FaUser />
                                                    </div>
                                                ))}

                                                {memberCount > 5 && (
                                                    <span className="team-extra-members">
                                                        +{memberCount - 5}
                                                    </span>
                                                )}

                                                <span className="team-member-count">
                                                    {memberCount} Members
                                                </span>

                                            </div>

                                        </div>

                                        <div className="team-skills">

                                            {teamSkills.map((skill, index) => (
                                                <span key={`${skill}-${index}`}>
                                                    {skill}
                                                </span>
                                            ))}

                                        </div>

                                        <div className="team-leader">
                                            <span>Team Leader</span>
                                            <strong>{leader || 'Not specified'}</strong>
                                        </div>

                                        <div className="team-card-actions">

                                            <button
                                                onClick={() => setSelectedTeam(team)}
                                                className="team-view-btn"
                                            >
                                                View Team
                                            </button>

                                            <button
                                                onClick={() => handleInvite(team)}
                                                className="team-invite-btn"
                                            >
                                                Invite
                                            </button>

                                        </div>

                                    </article>
                                )
                            })}

                        </div>

                    )}

                </section>

            </main>

            {/* TEAM DETAILS MODAL */}
            {selectedTeam && (

                <div
                    className="team-modal-overlay"
                    onClick={() => setSelectedTeam(null)}
                >

                    <div
                        className="team-modal"
                        onClick={e => e.stopPropagation()}
                    >

                        <div className="team-modal-header">
                            <div>
                                <span className="teams-eyebrow">TEAM INFORMATION</span>
                                <h2>Team Details</h2>
                            </div>

                            <button
                                onClick={() => setSelectedTeam(null)}
                                className="team-close-btn"
                            >
                                <FaTimes />
                            </button>
                        </div>

                        <div className="team-modal-project-icon">
                            <FaFolder />
                        </div>

                        <h3 className="team-modal-title">
                            {selectedTeam.title || selectedTeam.name}
                        </h3>

                        <p className="team-modal-description">
                            {selectedTeam.description || 'No project description available.'}
                        </p>

                        <div className="team-modal-details">

                            <div>
                                <span>Category</span>
                                <strong>{selectedTeam.category || 'Not specified'}</strong>
                            </div>

                            <div>
                                <span>Team Leader</span>
                                <strong>{getLeader(selectedTeam) || 'Not specified'}</strong>
                            </div>

                            <div>
                                <span>Members</span>
                                <strong>
                                    {getMemberCount(selectedTeam)}
                                    {' / '}
                                    {selectedTeam.teamSize ?? selectedTeam.members ?? 1}
                                </strong>
                            </div>

                            <div>
                                <span>Status</span>
                                <strong>{selectedTeam.status || 'Active'}</strong>
                            </div>

                        </div>

                        <div className="team-modal-skills">
                            <h4>Required Skills</h4>

                            <div className="team-skills">
                                {(selectedTeam.skills || []).map((skill, index) => (
                                    <span key={`${skill}-${index}`}>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <Link
                            to={`/project/${selectedTeam.id}`}
                            className="team-open-project-btn"
                        >
                            <FaExternalLinkAlt />
                            Open Project
                        </Link>

                    </div>

                </div>
            )}

            {/* INVITE MODAL */}
            {inviteTeam && (

                <div
                    className="team-modal-overlay"
                    onClick={() => setInviteTeam(null)}
                >

                    <div
                        className="team-modal invite-modal"
                        onClick={e => e.stopPropagation()}
                    >

                        <div className="team-modal-header">
                            <div>
                                <span className="teams-eyebrow">SHARE PROJECT</span>
                                <h2>Invite Teammates</h2>
                            </div>

                            <button
                                onClick={() => setInviteTeam(null)}
                                className="team-close-btn"
                            >
                                <FaTimes />
                            </button>
                        </div>

                        <p className="invite-description">
                            Share this project link with students you want to invite.
                        </p>

                        <div className="invite-link-box">
                            {`${window.location.origin}/project/${inviteTeam.id}`}
                        </div>

                        <button
                            onClick={copyInviteLink}
                            className="team-copy-btn"
                        >
                            {copied ? <FaCheck /> : <FaCopy />}
                            {copied ? 'Link Copied!' : 'Copy Invite Link'}
                        </button>

                    </div>

                </div>
            )}

        </div>
    )
}

export default MyTeams
