
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import {
  FaSearch, FaFilter, FaUsers, FaClock,
  FaArrowRight, FaPlus
} from 'react-icons/fa'

import './Explore.css'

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
  const [projects, setProjects] = useState(() => getProjects())
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All Projects')
  const [requestUpdates, setRequestUpdates] = useState({})

  // Refresh projects and requests when page opens or regains focus
  useEffect(() => {
    const refreshProjects = () => {
      setProjects(getProjects())
      setRequestUpdates({})
    }

    refreshProjects()

    window.addEventListener('focus', refreshProjects)

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        refreshProjects()
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      window.removeEventListener('focus', refreshProjects)
      document.removeEventListener(
        'visibilitychange',
        handleVisibilityChange
      )
    }
  }, [])

  const filteredProjects = projects.filter(project => {
    const searchText = search.toLowerCase()

    const matchesSearch =
      (project.title || '').toLowerCase().includes(searchText) ||
      (project.description || '').toLowerCase().includes(searchText) ||
      (project.skills || []).some(skill =>
        skill.toLowerCase().includes(searchText)
      )

    const matchesCategory =
      category === 'All Projects' ||
      project.category === category

    return matchesSearch && matchesCategory
  })

  const handleJoin = (project) => {
    // Get latest project data before sending request
    const latestProjects = getProjects()

    const latestProject = latestProjects.find(
      item => String(item.id) === String(project.id)
    )

    if (!latestProject) {
      alert('Project not found.')
      return
    }

    const currentMembers = Number(
      latestProject.currentMembers ?? latestProject.members ?? 1
    )

    const teamSize = Number(latestProject.teamSize) || 4

    if (currentMembers >= teamSize) {
      setProjects(latestProjects)
      alert('This team is already full.')
      return
    }

    const result = addJoinRequest(latestProject)

    if (!result.success) {
      setRequestUpdates(prev => ({
        ...prev,
        [project.id]: result.status
      }))

      if (result.status === 'Pending') {
        alert('You have already sent a request.')
      } else if (result.status === 'Accepted') {
        alert('Your request has already been accepted.')
      }

      return
    }

    setRequestUpdates(prev => ({
      ...prev,
      [project.id]: 'Pending'
    }))

    alert('Join request sent successfully!')
  }

  const getRequestStatus = (project) => {
    if (requestUpdates[project.id]) {
      return requestUpdates[project.id]
    }

    return getJoinRequestStatus(project.id)
  }

  const getMemberCount = (project) => {
    return Number(
      project.currentMembers ?? project.members ?? 1
    )
  }

  const getTeamSize = (project) => {
    return Number(project.teamSize) || 4
  }

  const getInitials = (project) => {
    if (project.initials) return project.initials

    return (project.title || 'Project')
      .split(' ')
      .slice(0, 2)
      .map(word => word[0])
      .join('')
      .toUpperCase()
  }

  return (
    <div className="explore-page">

      {/* NAVBAR */}
      <nav className="explore-navbar">
        <Link to="/" className="explore-brand">
          Skill<span>Sync</span>
        </Link>

        <div className="explore-nav-links">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/explore" className="active">Explore</Link>
          <Link to="/my-projects">My Projects</Link>
          <Link to="/my-teams">My Teams</Link>
          <Link to="/profile">My Profile</Link>
        </div>

        <Link to="/create-project" className="explore-nav-button">
          <FaPlus /> Create Project
        </Link>
      </nav>

      {/* MAIN */}
      <main className="explore-container">

        {/* HEADER */}
        <header className="explore-header">
          <div>
            <p className="explore-breadcrumb">
              Dashboard / Explore
            </p>

            <h1>Explore Projects</h1>

            <p className="explore-subtitle">
              Discover projects and find your next team.
            </p>
          </div>
        </header>

        {/* HERO */}
        <section className="explore-hero">
          <div className="explore-hero-content">
            <span>DISCOVER & COLLABORATE</span>

            <h2>Find Projects. Build Together.</h2>

            <p>
              Discover exciting projects, connect with talented students
              and turn your ideas into reality.
            </p>
          </div>

          <div className="explore-hero-icon">
            <FaUsers />
          </div>
        </section>

        {/* SEARCH */}
        <section className="explore-search-row">
          <div className="explore-search-box">
            <FaSearch />

            <input
              type="text"
              placeholder="Search projects, descriptions or skills..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="explore-clear-search"
              >
                Clear
              </button>
            )}
          </div>

          <Link to="/create-project" className="explore-create-button">
            <FaPlus /> Create Project
          </Link>
        </section>

        {/* CATEGORIES */}
        <section className="explore-categories">
          <div className="explore-section-label">
            <FaFilter />
            <h3>Categories</h3>
          </div>

          <div className="explore-category-list">
            {categories.map(item => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={
                  category === item
                    ? 'explore-category active'
                    : 'explore-category'
                }
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="explore-projects-section">

          <div className="explore-projects-heading">
            <div>
              <h2>Available Projects</h2>
              <p>
                {filteredProjects.length} projects found
              </p>
            </div>

            <span className="explore-result-count">
              {category}
            </span>
          </div>

          <div className="explore-project-grid">

            {filteredProjects.map(project => {
              const requestStatus = getRequestStatus(project)
              const memberCount = getMemberCount(project)
              const teamSize = getTeamSize(project)
              const isFull = memberCount >= teamSize

              return (
                <article
                  key={project.id}
                  className="explore-project-card"
                >

                  <div className="explore-card-top">
                    <div className="explore-project-avatar">
                      {getInitials(project)}
                    </div>

                    <span className={
                      isFull
                        ? 'explore-project-status full'
                        : 'explore-project-status open'
                    }>
                      {isFull ? 'Team Full' : 'Open'}
                    </span>
                  </div>

                  <span className="explore-project-category">
                    {project.category || 'Other'}
                  </span>

                  <h3>{project.title}</h3>

                  <p className="explore-project-description">
                    {project.description || 'No description available.'}
                  </p>

                  <div className="explore-skill-list">
                    {(project.skills || []).map((skill, index) => (
                      <span key={`${skill}-${index}`}>
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="explore-card-info">
                    <span>
                      <FaUsers />
                      {memberCount}/{teamSize} Members
                    </span>

                    <span>
                      <FaClock />
                      {project.duration || 'Flexible'}
                    </span>
                  </div>

                  <div className="explore-card-actions">

                    <button
                      type="button"
                      disabled={
                        Boolean(requestStatus) ||
                        isFull ||
                        project.isMine
                      }
                      onClick={() => handleJoin(project)}
                      className={
                        requestStatus
                          ? 'explore-join-button requested'
                          : isFull || project.isMine
                            ? 'explore-join-button disabled'
                            : 'explore-join-button'
                      }
                    >
                      {project.isMine
                        ? 'Your Project'
                        : requestStatus === 'Accepted'
                          ? 'Accepted'
                          : requestStatus === 'Pending'
                            ? 'Request Sent'
                            : requestStatus === 'Rejected'
                              ? 'Request Rejected'
                              : isFull
                                ? 'Team Full'
                                : <>Join Project <FaArrowRight /></>}
                    </button>

                    <Link
                      to={`/project/${project.id}`}
                      className="explore-details-button"
                    >
                      View Details
                    </Link>

                  </div>

                </article>
              )
            })}

          </div>

          {/* EMPTY STATE */}
          {filteredProjects.length === 0 && (
            <div className="explore-empty-state">
              <div className="explore-empty-icon">
                <FaSearch />
              </div>

              <h3>No projects found</h3>

              <p>
                Try another search keyword or select a different category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch('')
                  setCategory('All Projects')
                }}
              >
                Clear Filters
              </button>
            </div>
          )}

        </section>

      </main>
    </div>
  )
}

export default Explore
