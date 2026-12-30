
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FaUser, FaCamera, FaGithub, FaLinkedin,
  FaPlus, FaTimes, FaSave, FaArrowLeft
} from 'react-icons/fa'
import './Profile.css'

import {
  getProfile,
  saveProfile
} from '../utils/profileStorage'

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

    if (success) {
      setMessage('Profile saved successfully!')
    } else {
      setMessage('Unable to save profile. Please try again.')
    }
  }

  return (
    <section className="Profile">
      <div className="profile-container">

        <div className="profile-header">
          <div>
            <Link to="/dashboard" className="profile-back">
              <FaArrowLeft /> Back to Dashboard
            </Link>

            <h1>My Profile</h1>
            <p>Manage your personal information and skills.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="profile-layout">

            {/* LEFT PROFILE CARD */}

            <div className="profile-left">

              <div className="profile-avatar">
                <div className="avatar-circle">
                  <FaUser />
                </div>

                <button type="button" className="camera-btn">
                  <FaCamera />
                </button>
              </div>

              <h2>{profile.name || 'Your Name'}</h2>

              <p className="profile-branch">
                {profile.branch}
              </p>

              <div className="profile-status">
                <span></span>
                {profile.availability}
              </div>

              <div className="profile-divider"></div>

              <div className="profile-info">
                <p><strong>College</strong></p>
                <span>{profile.college}</span>

                <p><strong>Semester</strong></p>
                <span>{profile.semester}</span>
              </div>

              <div className="profile-social">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaGithub />
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaLinkedin />
                </a>
              </div>

            </div>

            {/* RIGHT PROFILE FORM */}

            <div className="profile-right">

              {/* PERSONAL INFORMATION */}

              <div className="profile-section">

                <h3>Personal Information</h3>
                <p>Update your basic details.</p>

                <div className="profile-fields">

                  <div className="profile-input">
                    <label>Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={profile.name}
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
                      value={profile.email}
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
                      value={profile.college}
                      onChange={handleChange}
                      placeholder="Enter college name"
                    />
                  </div>

                  <div className="profile-input">
                    <label>Branch</label>
                    <input
                      type="text"
                      name="branch"
                      value={profile.branch}
                      onChange={handleChange}
                      placeholder="Enter your branch"
                    />
                  </div>

                  <div className="profile-input">
                    <label>Semester</label>

                    <select
                      name="semester"
                      value={profile.semester}
                      onChange={handleChange}
                    >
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
                      value={profile.availability}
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

                <h3>About Me</h3>
                <p>Tell other students about yourself.</p>

                <textarea
                  name="bio"
                  value={profile.bio}
                  onChange={handleChange}
                  placeholder="Write something about yourself..."
                  rows="4"
                />

              </div>

              {/* SKILLS */}

              <div className="profile-section">

                <h3>My Skills</h3>
                <p>Add the technologies and skills you know.</p>

                <div className="profile-tags">

                  {skills.map((skill, index) => (
                    <span className="profile-tag" key={`${skill}-${index}`}>
                      {skill}

                      <button
                        type="button"
                        onClick={() => removeSkill(index)}
                      >
                        <FaTimes />
                      </button>
                    </span>
                  ))}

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
                    <FaPlus /> Add
                  </button>

                </div>
              </div>

              {/* INTERESTS */}

              <div className="profile-section">

                <h3>Interests</h3>
                <p>What are you interested in?</p>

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
                      >
                        <FaTimes />
                      </button>
                    </span>
                  ))}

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
                    <FaPlus /> Add
                  </button>

                </div>
              </div>

              {/* SOCIAL LINKS */}

              <div className="profile-section">

                <h3>Social Links</h3>
                <p>Connect your developer profiles.</p>

                <div className="profile-input">
                  <label><FaGithub /> GitHub URL</label>

                  <input
                    type="url"
                    name="github"
                    value={profile.github}
                    onChange={handleChange}
                    placeholder="https://github.com/username"
                  />
                </div>

                <div className="profile-input">
                  <label><FaLinkedin /> LinkedIn URL</label>

                  <input
                    type="url"
                    name="linkedin"
                    value={profile.linkedin}
                    onChange={handleChange}
                    placeholder="https://linkedin.com/in/username"
                  />
                </div>

              </div>

              {/* SAVE BUTTON */}

              <div className="profile-save">

                {message && (
                  <p
                    style={{
                      color: message.includes('successfully') ? 'green' : 'red',
                      marginBottom: '12px'
                    }}
                  >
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
