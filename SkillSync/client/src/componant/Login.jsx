
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Login.css'
import { loginUser, resetPassword } from '../utils/authStorage'

const Login = () => {
  const navigate = useNavigate()

  const [showPassword, setShowPassword] = useState(false)
  const [forgotMode, setForgotMode] = useState(false)

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const [resetData, setResetData] = useState({
    email: '',
    newPassword: '',
    confirmPassword: ''
  })

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
  }

  const handleResetChange = (e) => {
    setResetData({
      ...resetData,
      [e.target.name]: e.target.value
    })
    setError('')
    setSuccess('')
  }

  const handleLogin = (e) => {
    e.preventDefault()

    const result = loginUser(formData.email, formData.password)

    if (!result.success) {
      setError(result.message)
      return
    }

    navigate('/dashboard')
  }

  const handleResetPassword = (e) => {
    e.preventDefault()

    if (resetData.newPassword.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    if (resetData.newPassword !== resetData.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    const result = resetPassword(
      resetData.email,
      resetData.newPassword
    )

    if (!result.success) {
      setError(result.message)
      return
    }

    setSuccess(result.message)
    setError('')

    setFormData({
      email: resetData.email,
      password: ''
    })

    setResetData({
      email: '',
      newPassword: '',
      confirmPassword: ''
    })
  }

  const openForgotPassword = () => {
    setForgotMode(true)
    setError('')
    setSuccess('')
    setResetData({
      ...resetData,
      email: formData.email
    })
  }

  return (
    <section className="Login">
      <div className="login-card">

        <div className="login-heading">
          <h2>{forgotMode ? 'Reset Password' : 'Welcome Back!'}</h2>
          <p>
            {forgotMode
              ? 'Create a new password for your account.'
              : 'Login to continue your SkillSync journey.'}
          </p>
        </div>

        {forgotMode ? (

          <form onSubmit={handleResetPassword}>

            <div className="login-field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={resetData.email}
                onChange={handleResetChange}
                placeholder="Enter registered email"
                required
              />
            </div>

            <div className="login-field">
              <label>New Password</label>
              <input
                type="password"
                name="newPassword"
                value={resetData.newPassword}
                onChange={handleResetChange}
                placeholder="Enter new password"
                minLength="6"
                required
              />
            </div>

            <div className="login-field">
              <label>Confirm New Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={resetData.confirmPassword}
                onChange={handleResetChange}
                placeholder="Confirm new password"
                required
              />
            </div>

            {error && (
              <p style={{ color: '#ef4444', marginBottom: '12px' }}>
                {error}
              </p>
            )}

            {success && (
              <p style={{ color: '#16a34a', marginBottom: '12px' }}>
                {success}
              </p>
            )}

            <button type="submit" className="login-btn">
              Reset Password
            </button>

            <div className="signup-link">
              <p>
                <button
                  type="button"
                  onClick={() => {
                    setForgotMode(false)
                    setError('')
                    setSuccess('')
                  }}
                >
                  Back to Login
                </button>
              </p>
            </div>

          </form>

        ) : (

          <form onSubmit={handleLogin}>

            <div className="login-field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="login-field">
              <label>Password</label>

              <div className="password-box">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                />

                <button
                  type="button"
                  className="show-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div className="login-options">
              <label>
                <input type="checkbox" />
                Remember me
              </label>

              <button
                type="button"
                onClick={openForgotPassword}
                style={{
                  border: 'none',
                  background: 'none',
                  color: '#6366f1',
                  cursor: 'pointer'
                }}
              >
                Forgot Password?
              </button>
            </div>

            {error && (
              <p style={{ color: '#ef4444', marginBottom: '12px' }}>
                {error}
              </p>
            )}

            <button type="submit" className="login-btn">
              Login
            </button>

          </form>
        )}

        <div className="signup-link">
          <p>
            Don't have an account?
            <Link to="/signup"> Sign Up</Link>
          </p>
        </div>

      </div>
    </section>
  )
}

export default Login
