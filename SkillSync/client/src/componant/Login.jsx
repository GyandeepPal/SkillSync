
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Login.css'
import { loginUser, resetPassword } from '../utils/authStorage'

const Login = ({ onClose }) => {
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

    // Login Input Change
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
        setError('')
    }

    // Reset Input Change
    const handleResetChange = (e) => {
        setResetData({
            ...resetData,
            [e.target.name]: e.target.value
        })
        setError('')
        setSuccess('')
    }

    // Login Function
    const handleLogin = (e) => {
        e.preventDefault()

        const result = loginUser(
            formData.email,
            formData.password
        )

        if (!result.success) {
            setError(result.message)
            return
        }

        if (onClose) {
            onClose()
        }

        navigate('/dashboard')
    }

    // Reset Password Function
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

    // Forgot Password
    const openForgotPassword = () => {
        setForgotMode(true)
        setError('')
        setSuccess('')

        setResetData({
            ...resetData,
            email: formData.email
        })
    }

    const handleClose = () => {
        if (onClose) onClose()
    }

    return (
        <section className={onClose ? 'Login login-modal' : 'Login'}>

            <div className="login-card">

                {/* Close Button */}
                {onClose && (
                    <button
                        type="button"
                        className="login-close"
                        onClick={handleClose}
                        aria-label="Close login"
                    >
                        ×
                    </button>
                )}

                {/* Heading */}
                <div className="login-heading">
                    <h2>
                        {forgotMode ? 'Reset Password' : 'Welcome Back!'}
                    </h2>

                    <p>
                        {forgotMode
                            ? 'Create a new password for your account.'
                            : 'Login to continue your SkillSync journey.'}
                    </p>
                </div>

                {/* Forgot Password Form */}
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
                            <p className="login-error">{error}</p>
                        )}

                        {success && (
                            <p className="login-success">{success}</p>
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

                    /* Login Form */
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
                                className="forgot-btn"
                                onClick={openForgotPassword}
                            >
                                Forgot Password?
                            </button>

                        </div>

                        {error && (
                            <p className="login-error">{error}</p>
                        )}

                        <button type="submit" className="login-btn">
                            Login
                        </button>

                    </form>
                )}

                {/* Signup Link */}
                <div className="signup-link">
                    <p>
                        Don't have an account?
                        <Link to="/signup" onClick={handleClose}>
                            {' '}Sign Up
                        </Link>
                    </p>
                </div>

            </div>

        </section>
    )
}

export default Login
