const STORAGE_KEY = 'skillsync_profile'

export const defaultProfile = {
  name: 'Gyan Deep Pal',
  email: 'gyan@example.com',
  college: 'Your College Name',
  branch: 'Computer Science Engineering',
  semester: '5th Semester',
  bio: 'Passionate developer interested in building real-world projects and collaborating with talented people.',
  github: 'https://github.com/',
  linkedin: 'https://linkedin.com/',
  availability: 'Available',
  skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Java', 'Node.js'],
  interests: ['Web Development', 'DSA', 'Open Source']
}

export const getProfile = () => {
  try {
    const savedProfile = localStorage.getItem(STORAGE_KEY)

    if (savedProfile) {
      return {
        ...defaultProfile,
        ...JSON.parse(savedProfile)
      }
    }

    return defaultProfile
  } catch (error) {
    console.error('Error loading profile:', error)
    return defaultProfile
  }
}

export const saveProfile = (profile) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
    return true
  } catch (error) {
    console.error('Error saving profile:', error)
    return false
  }
}