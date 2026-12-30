
const USERS_KEY = 'skillsync_users'
const CURRENT_USER_KEY = 'skillsync_current_user'

export const signupUser = (userData) => {
  try {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
    const email = userData.email.trim().toLowerCase()

    const exists = users.some(user => user.email.toLowerCase() === email)

    if (exists) {
      return {
        success: false,
        message: 'Email already registered. Please login.'
      }
    }

    const newUser = {
      id: `user-${Date.now()}`,
      name: userData.name.trim(),
      email,
      college: userData.college.trim(),
      password: userData.password
    }

    users.push(newUser)
    localStorage.setItem(USERS_KEY, JSON.stringify(users))

    const currentUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      college: newUser.college
    }

    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser))

    return { success: true, user: currentUser }
  } catch (error) {
    return { success: false, message: 'Unable to create account.' }
  }
}

export const loginUser = (email, password) => {
  try {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]')

    const user = users.find(item =>
      item.email.toLowerCase() === email.trim().toLowerCase() &&
      item.password === password
    )

    if (!user) {
      return { success: false, message: 'Invalid email or password.' }
    }

    const currentUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      college: user.college
    }

    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser))

    return { success: true, user: currentUser }
  } catch (error) {
    return { success: false, message: 'Unable to login. Please try again.' }
  }
}

export const resetPassword = (email, newPassword) => {
  try {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]')

    const userIndex = users.findIndex(
      user => user.email.toLowerCase() === email.trim().toLowerCase()
    )

    if (userIndex === -1) {
      return {
        success: false,
        message: 'This email is not registered.'
      }
    }

    users[userIndex].password = newPassword

    localStorage.setItem(USERS_KEY, JSON.stringify(users))

    return {
      success: true,
      message: 'Password updated successfully!'
    }
  } catch (error) {
    return {
      success: false,
      message: 'Unable to reset password.'
    }
  }
}

export const getCurrentUser = () => {
  try {
    return JSON.parse(localStorage.getItem(CURRENT_USER_KEY) || 'null')
  } catch {
    return null
  }
}

export const logoutUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY)
}
