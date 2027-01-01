
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FaUser, FaGithub, FaLinkedin,
  FaPlus, FaTimes, FaSave, FaArrowLeft,
  FaGraduationCap, FaCode, FaClock
} from 'react-icons/fa'

import './Profile.css'
import { getProfile, saveProfile } from '../utils/profileStorage'

const Profile = () => {
  const [profile, setProfile] = useState(getProfile)
  const [newSkill, setNewSkill] = useState('')
  const [newInterest, setNewInterest] = useState('')
  const [message, setMessage] = useState('')

  const skills = profile.skills || []
  const interests = profile.interests || []

  const handleChange = (e) => {
    const { name, value } = e.target

    setProfile(prev => ({
      ...prev,
      [name]: value
    }))

    setMessage('')
  }

  const addSkill = () => {
    const value = newSkill.trim()

    if (
      value &&
      !skills.some(skill => skill.toLowerCase() === value.toLowerCase())
    ) {
      setProfile(prev => ({
        ...prev,
        skills: [...(prev.skills || []), value]
      }))

      setNewSkill('')
      setMessage('')
    }
  }

  const removeSkill = (index) => {
    setProfile(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }))
    setMessage('')
  }

  const addInterest = () => {
    const value = newInterest.trim()

    if (
      value &&
      !interests.some(item => item.toLowerCase() === value.toLowerCase())
    ) {
      setProfile(prev => ({
        ...prev,
        interests: [...(prev.interests || []), value]
      }))

      setNewInterest('')
      setMessage('')
    }
  }

  const removeInterest = (index) => {
    setProfile(prev => ({
      ...prev,
      interests: prev.interests.filter((_, i) => i !== index)
    }))
    setMessage('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const success = saveProfile(profile)

    setMessage(
      success
        ? 'Profile saved successfully!'
        : 'Unable to save profile. Please try again.'
    )
  }

  const initials = (profile.name || 'Your Name')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(word => word[0])
    .join('')
    .toUpperCase()

  return (
    <section className="Profile">
      <div className="profile-container">

        {/* HEADER */}
        <div className="profile-header">
          <div>
            <Link to="/dashboard" className="profile-back">
              <FaArrowLeft /> Back to Dashboard
            </Link>

            <h1>My Profile</h1>
            <p>Manage your personal information and skills.</p>
          </div>

          <div className="profile-header-icon">
            <FaUser />
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="profile-layout">

            {/* LEFT PROFILE CARD */}
            <aside className="profile-left">

              <div className="profile-avatar">
                <div className="avatar-circle">
                  {initials || <FaUser />}
                </div>
              </div>

              <h2>{profile.name || 'Your Name'}</h2>

              <p className="profile-branch">
                {profile.branch || 'Your Branch'}
              </p>

              <div className="profile-status">
                <span></span>
                {profile.availability || 'Available'}
              </div>

              <div className="profile-divider"></div>

              <div className="profile-info">
                <div className="profile-info-item">
                  <FaGraduationCap />
                  <div>
                    <small>College</small>
                    <strong>{profile.college || 'Not added'}</strong>
                  </div>
                </div>

                <div className="profile-info-item">
                  <FaCode />
                  <div>
                    <small>Branch</small>
                    <strong>{profile.branch || 'Not added'}</strong>
                  </div>
                </div>

                <div className="profile-info-item">
                  <FaClock />
                  <div>
                    <small>Semester</small>
                    <strong>{profile.semester || 'Not added'}</strong>
                  </div>
                </div>
              </div>

              <div className="profile-divider"></div>

              <h4 className="profile-social-heading">Social Profiles</h4>

              <div className="profile-social">
                {profile.github && (
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                  >
                    <FaGithub />
                  </a>
                )}

                {profile.linkedin && (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedin />
                  </a>
                )}

                {!profile.github && !profile.linkedin && (
                  <span className="profile-no-social">
                    No social links added
                  </span>
                )}
              </div>

            </aside>

            {/* RIGHT FORM */}
            <div className="profile-right">

              {/* PERSONAL INFORMATION */}
              <div className="profile-section">
                <div className="profile-section-heading">
                  <h3>Personal Information</h3>
                  <p>Update your basic details.</p>
                </div>

                <div className="profile-fields">

                  <div className="profile-input">
                    <label>Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={profile.name || ''}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="profile-input">
                    <label>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={profile.email || ''}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                    />
                  </div>

                  <div className="profile-input">
                    <label>College Name</label>
                    <input
                      type="text"
                      name="college"
                      value={profile.college || ''}
                      onChange={handleChange}
                      placeholder="Enter college name"
                    />
                  </div>

                  <div className="profile-input">
                    <label>Branch</label>
                    <input
                      type="text"
                      name="branch"
                      value={profile.branch || ''}
                      onChange={handleChange}
                      placeholder="Enter your branch"
                    />
                  </div>

                  <div className="profile-input">
                    <label>Semester</label>
                    <select
                      name="semester"
                      value={profile.semester || ''}
                      onChange={handleChange}
                    >
                      <option value="">Select Semester</option>
                      {Array.from({ length: 8 }, (_, i) => {
                        const suffix = ['st', 'nd', 'rd'][i] || 'th'
                        const value = `${i + 1}${suffix} Semester`

                        return (
                          <option key={i} value={value}>
                            {value}
                          </option>
                        )
                      })}
                    </select>
                  </div>

                  <div className="profile-input">
                    <label>Availability</label>
                    <select
                      name="availability"
                      value={profile.availability || 'Available'}
                      onChange={handleChange}
                    >
                      <option>Available</option>
                      <option>Busy</option>
                      <option>Not Available</option>
                    </select>
                  </div>

                </div>
              </div>

              {/* ABOUT ME */}
              <div className="profile-section">
                <div className="profile-section-heading">
                  <h3>About Me</h3>
                  <p>Tell other students about yourself.</p>
                </div>

                <textarea
                  name="bio"
                  value={profile.bio || ''}
                  onChange={handleChange}
                  placeholder="Write something about yourself..."
                  rows="4"
                />
              </div>

              {/* SKILLS */}
              <div className="profile-section">
                <div className="profile-section-heading">
                  <h3>My Skills</h3>
                  <p>Add the technologies and skills you know.</p>
                </div>

                <div className="profile-tags">
                  {skills.map((skill, index) => (
                    <span className="profile-tag" key={`${skill}-${index}`}>
                      {skill}
                      <button
                        type="button"
                        onClick={() => removeSkill(index)}
                        aria-label={`Remove ${skill}`}
                      >
                        <FaTimes />
                      </button>
                    </span>
                  ))}

                  {skills.length === 0 && (
                    <span className="profile-empty-tag">
                      No skills added yet
                    </span>
                  )}
                </div>

                <div className="profile-add">
                  <input
                    value={newSkill}
                    onChange={e => setNewSkill(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') {
                        e.preventDefault()
                        addSkill()
                      }
                    }}
                    placeholder="Add a skill..."
                  />

                  <button type="button" onClick={addSkill}>
                    <FaPlus /> Add Skill
                  </button>
                </div>
              </div>

              {/* INTERESTS */}
              <div className="profile-section">
                <div className="profile-section-heading">
                  <h3>Interests</h3>
                  <p>What are you interested in?</p>
                </div>

                <div className="profile-tags">
                  {interests.map((interest, index) => (
                    <span
                      className="profile-tag interest-tag"
                      key={`${interest}-${index}`}
                    >
                      {interest}
                      <button
                        type="button"
                        onClick={() => removeInterest(index)}
                        aria-label={`Remove ${interest}`}
                      >
                        <FaTimes />
                      </button>
                    </span>
                  ))}

                  {interests.length === 0 && (
                    <span className="profile-empty-tag">
                      No interests added yet
                    </span>
                  )}
                </div>

                <div className="profile-add">
                  <input
                    value={newInterest}
                    onChange={e => setNewInterest(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') {
                        e.preventDefault()
                        addInterest()
                      }
                    }}
                    placeholder="Add an interest..."
                  />

                  <button type="button" onClick={addInterest}>
                    <FaPlus /> Add Interest
                  </button>
                </div>
              </div>

              {/* SOCIAL LINKS */}
              <div className="profile-section">
                <div className="profile-section-heading">
                  <h3>Social Links</h3>
                  <p>Connect your developer profiles.</p>
                </div>

                <div className="profile-input social-input">
                  <label><FaGithub /> GitHub URL</label>
                  <input
                    type="url"
                    name="github"
                    value={profile.github || ''}
                    onChange={handleChange}
                    placeholder="https://github.com/username"
                  />
                </div>

                <div className="profile-input social-input">
                  <label><FaLinkedin /> LinkedIn URL</label>
                  <input
                    type="url"
                    name="linkedin"
                    value={profile.linkedin || ''}
                    onChange={handleChange}
                    placeholder="https://linkedin.com/in/username"
                  />
                </div>
              </div>

              {/* SAVE */}
              <div className="profile-save">
                {message && (
                  <p className={
                    message.includes('successfully')
                      ? 'profile-success'
                      : 'profile-error'
                  }>
                    {message}
                  </p>
                )}

                <button type="submit">
                  <FaSave /> Save Changes
                </button>
              </div>

            </div>
          </div>
        </form>
      </div>
    </section>
  )
}

export default Profile
