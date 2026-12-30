
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FaUsers,
  FaTimes,
  FaCopy,
  FaExternalLinkAlt,
  FaCode,
  FaUser,
  FaCheck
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

  // Created projects
  const myProjects = projects.filter(project => project.isMine)

  // Accepted join requests
  const acceptedRequests = requests.filter(
    request =>
      request.type === 'sent' &&
      request.status === 'Accepted'
  )

  // Combine created and joined projects
  const joinedProjects = acceptedRequests
    .map(request =>
      projects.find(
        project => String(project.id) === String(request.projectId)
      )
    )
    .filter(Boolean)

  const allTeams = [...myProjects, ...joinedProjects]

  // Remove duplicate projects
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

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active':
        return 'bg-green-500/10 text-green-400'

      case 'Recruiting':
        return 'bg-yellow-500/10 text-yellow-400'

      case 'Completed':
        return 'bg-blue-500/10 text-blue-400'

      case 'Pending':
        return 'bg-yellow-500/10 text-yellow-400'

      default:
        return 'bg-gray-500/10 text-gray-400'
    }
  }

  const getInitials = (name) => {
    if (!name) return 'TM'

    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .substring(0, 2)
      .toUpperCase()
  }

  const handleInvite = (team) => {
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

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white">

      {/* Header */}

      <header className="flex items-center justify-between border-b border-gray-800 px-6 py-5 md:px-12">

        <Link to="/dashboard" className="text-2xl font-bold text-purple-400">
          SkillSync
        </Link>

        <Link
          to="/dashboard"
          className="text-sm text-gray-300 hover:text-purple-400"
        >
          ← Dashboard
        </Link>

      </header>

      <main className="mx-auto max-w-7xl px-5 py-10 md:px-10">

        {/* Heading */}

        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-purple-400">
              Collaboration Space
            </p>

            <h1 className="text-3xl font-bold md:text-4xl">
              My Teams
            </h1>

            <p className="mt-2 text-gray-400">
              Connect with your teammates and build amazing projects.
            </p>
          </div>

          <Link
            to="/explore"
            className="w-fit rounded-lg bg-purple-600 px-5 py-3 font-semibold hover:bg-purple-700"
          >
            Find Teammates
          </Link>

        </div>

        {/* Stats */}

        <div className="mb-8 grid gap-5 sm:grid-cols-3">

          <div className="rounded-xl border border-gray-800 bg-[#141A29] p-5">
            <p className="text-sm text-gray-400">Total Teams</p>

            <h2 className="mt-2 text-3xl font-bold">
              {teams.length.toString().padStart(2, '0')}
            </h2>
          </div>

          <div className="rounded-xl border border-gray-800 bg-[#141A29] p-5">
            <p className="text-sm text-gray-400">Active Teams</p>

            <h2 className="mt-2 text-3xl font-bold text-green-400">
              {activeTeams.toString().padStart(2, '0')}
            </h2>
          </div>

          <div className="rounded-xl border border-gray-800 bg-[#141A29] p-5">
            <p className="text-sm text-gray-400">Total Members</p>

            <h2 className="mt-2 text-3xl font-bold text-purple-400">
              {totalMembers.toString().padStart(2, '0')}
            </h2>
          </div>

        </div>

        {/* Team Cards */}

        <div className="mb-5">
          <h2 className="text-xl font-bold">Your Teams</h2>

          <p className="mt-1 text-sm text-gray-400">
            Teams you have created or joined.
          </p>
        </div>

        {teams.length === 0 ? (

          <div className="rounded-xl border border-gray-800 bg-[#141A29] px-5 py-16 text-center">

            <FaUsers className="mx-auto mb-4 text-5xl text-gray-600" />

            <h3 className="text-xl font-bold">
              No Teams Yet
            </h3>

            <p className="mt-2 text-gray-400">
              Create a project or join an existing team to get started.
            </p>

            <Link
              to="/explore"
              className="mt-6 inline-block rounded-lg bg-purple-600 px-6 py-3 font-semibold hover:bg-purple-700"
            >
              Explore Projects
            </Link>

          </div>

        ) : (

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

            {teams.map(team => {

              const teamSkills = team.skills || []

              const memberCount = Number(
                team.currentMembers ?? team.members ?? 1
              )

              const leader = team.owner ||
                (team.isMine ? profile.name : 'Team Leader')

              return (

                <div
                  key={team.id}
                  className="rounded-xl border border-gray-800 bg-[#141A29] p-6 transition hover:-translate-y-1 hover:border-purple-500"
                >

                  <div className="mb-5 flex items-center justify-between">

                    <span className={`rounded-full px-3 py-1 text-xs ${getStatusColor(team.status)}`}>
                      {team.status || 'Active'}
                    </span>

                    <span className="text-sm text-gray-400">
                      👥 {memberCount} Members
                    </span>

                  </div>

                  <h3 className="mb-2 text-xl font-bold">
                    {team.title || team.name}
                  </h3>

                  <p className="mb-5 text-sm text-gray-400">
                    {team.category || 'Project'}
                  </p>

                  {/* Members */}

                  <div className="mb-5">

                    <p className="mb-3 text-sm text-gray-400">
                      Team Members
                    </p>

                    <div className="flex items-center">

                      <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#141A29] bg-purple-600 text-xs font-bold">
                        {getInitials(profile.name)}
                      </div>

                      {Array.from({
                        length: Math.max(0, Math.min(memberCount - 1, 4))
                      }).map((_, index) => (

                        <div
                          key={index}
                          className="-ml-2 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#141A29] bg-gray-700 text-xs font-bold"
                        >
                          <FaUser />
                        </div>

                      ))}

                      {memberCount > 5 && (
                        <span className="ml-2 text-xs text-gray-400">
                          +{memberCount - 5}
                        </span>
                      )}

                    </div>

                  </div>

                  {/* Skills */}

                  <div className="mb-5 flex flex-wrap gap-2">

                    {teamSkills.map((skill, index) => (
                      <span
                        key={`${skill}-${index}`}
                        className="rounded-md bg-gray-800 px-3 py-1 text-xs text-gray-300"
                      >
                        {skill}
                      </span>
                    ))}

                  </div>

                  <div className="mb-5 border-t border-gray-800 pt-4 text-sm text-gray-400">
                    Team Leader:
                    <span className="ml-1 text-white">
                      {leader}
                    </span>
                  </div>

                  {/* Buttons */}

                  <div className="flex gap-3">

                    <button
                      onClick={() => setSelectedTeam(team)}
                      className="flex-1 rounded-lg bg-purple-600 py-2.5 text-sm font-semibold hover:bg-purple-700"
                    >
                      View Team
                    </button>

                    <button
                      onClick={() => handleInvite(team)}
                      className="rounded-lg border border-gray-700 px-4 py-2 text-sm hover:bg-gray-800"
                    >
                      Invite
                    </button>

                  </div>

                </div>
              )
            })}

          </div>
        )}

      </main>

      {/* TEAM DETAILS MODAL */}

      {selectedTeam && (

        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setSelectedTeam(null)}
        >

          <div
            className="w-full max-w-lg rounded-2xl border border-gray-700 bg-[#141A29] p-6"
            onClick={e => e.stopPropagation()}
          >

            <div className="mb-6 flex items-center justify-between">

              <h2 className="text-2xl font-bold">
                Team Details
              </h2>

              <button
                onClick={() => setSelectedTeam(null)}
                className="text-gray-400 hover:text-white"
              >
                <FaTimes />
              </button>

            </div>

            <h3 className="mb-2 text-xl font-bold text-purple-400">
              {selectedTeam.title || selectedTeam.name}
            </h3>

            <p className="mb-4 text-sm text-gray-400">
              {selectedTeam.description || 'No project description available.'}
            </p>

            <div className="space-y-3 text-sm">

              <p>
                <span className="text-gray-400">Category: </span>
                {selectedTeam.category || 'Not specified'}
              </p>

              <p>
                <span className="text-gray-400">Team Leader: </span>
                {selectedTeam.owner || (selectedTeam.isMine ? profile.name : 'Team Leader')}
              </p>

              <p>
                <span className="text-gray-400">Members: </span>
                {selectedTeam.currentMembers ?? selectedTeam.members ?? 1}
                {' / '}
                {selectedTeam.teamSize ?? selectedTeam.members ?? 1}
              </p>

              <p>
                <span className="text-gray-400">Status: </span>
                {selectedTeam.status || 'Active'}
              </p>

            </div>

            <div className="mt-5">
              <p className="mb-3 text-sm font-semibold">
                Required Skills
              </p>

              <div className="flex flex-wrap gap-2">
                {(selectedTeam.skills || []).map((skill, index) => (
                  <span
                    key={index}
                    className="rounded-md bg-gray-800 px-3 py-1 text-xs text-purple-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <Link
              to={`/project/${selectedTeam.id}`}
              className="mt-6 flex items-center justify-center gap-2 rounded-lg bg-purple-600 py-3 font-semibold hover:bg-purple-700"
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setInviteTeam(null)}
        >

          <div
            className="w-full max-w-md rounded-2xl border border-gray-700 bg-[#141A29] p-6"
            onClick={e => e.stopPropagation()}
          >

            <div className="mb-5 flex items-center justify-between">

              <h2 className="text-xl font-bold">
                Invite Teammates
              </h2>

              <button
                onClick={() => setInviteTeam(null)}
                className="text-gray-400 hover:text-white"
              >
                <FaTimes />
              </button>

            </div>

            <p className="mb-4 text-sm text-gray-400">
              Share this project link with students you want to invite.
            </p>

            <div className="break-all rounded-lg border border-gray-700 bg-[#0B0F19] p-3 text-sm text-purple-300">
              {`${window.location.origin}/project/${inviteTeam.id}`}
            </div>

            <button
              onClick={copyInviteLink}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-purple-600 py-3 font-semibold hover:bg-purple-700"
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
