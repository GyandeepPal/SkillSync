
const STORAGE_KEY = 'skillsync_projects'

const defaultProjects = [
    {
        id: '1',
        title: 'E-Commerce Website',
        description: 'A full-stack online shopping platform with user authentication and payment integration.',
        category: 'Web Development',
        skills: ['React', 'Node.js', 'MongoDB'],
        members: 4,
        currentMembers: 3,
        teamSize: 4,
        duration: '2-3 Months',
        availability: 'Part Time',
        initials: 'EW',
        role: 'Creator',
        status: 'Active',
        isMine: true
    },
    {
        id: '2',
        title: 'AI Chatbot',
        description: 'An intelligent chatbot that answers user questions using AI technology.',
        category: 'AI / ML',
        skills: ['Python', 'AI', 'Machine Learning'],
        members: 3,
        currentMembers: 2,
        teamSize: 4,
        duration: '2-3 Months',
        availability: 'Part Time',
        initials: 'AC',
        role: 'Member',
        status: 'Pending',
        isMine: true
    },
    {
        id: '3',
        title: 'Student Management System',
        description: 'A platform to manage student records, attendance and academic performance.',
        category: 'Web Development',
        skills: ['React', 'Express', 'MySQL'],
        members: 5,
        currentMembers: 5,
        teamSize: 5,
        duration: '2 Months',
        availability: 'Part Time',
        initials: 'SM',
        role: 'Creator',
        status: 'Completed',
        isMine: true
    },
    {
        id: '4',
        title: 'Campus Connect',
        description: 'A platform where college students can connect, share resources and collaborate.',
        category: 'Web Development',
        skills: ['JavaScript', 'Express', 'MongoDB'],
        members: 4,
        currentMembers: 3,
        teamSize: 5,
        duration: '3 Months',
        availability: 'Flexible',
        initials: 'CC',
        role: 'Member',
        status: 'Active',
        isMine: false
    },
    {
        id: '5',
        title: 'Smart Expense Tracker',
        description: 'Track daily expenses and visualize spending habits with interactive charts.',
        category: 'App Development',
        skills: ['React Native', 'Firebase'],
        members: 1,
        currentMembers: 1,
        teamSize: 3,
        duration: '1 Month',
        availability: 'Part Time',
        initials: 'SE',
        role: 'Member',
        status: 'Active',
        isMine: false
    },
    {
        id: '6',
        title: 'Fake News Detector',
        description: 'Use machine learning to identify potentially misleading news articles.',
        category: 'AI / ML',
        skills: ['Python', 'NLP', 'ML'],
        members: 2,
        currentMembers: 2,
        teamSize: 4,
        duration: '2 Months',
        availability: 'Flexible',
        initials: 'FN',
        role: 'Member',
        status: 'Pending',
        isMine: false
    }
]

// GET ALL PROJECTS
export const getProjects = () => {
    try {
        const storedProjects = localStorage.getItem(STORAGE_KEY)

        if (storedProjects !== null) {
            const parsedProjects = JSON.parse(storedProjects)
            return Array.isArray(parsedProjects) ? parsedProjects : defaultProjects
        }

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(defaultProjects)
        )

        return defaultProjects

    } catch (error) {
        console.error('Error loading projects:', error)
        return defaultProjects
    }
}

// SAVE PROJECTS
export const saveProjects = (projects) => {
    try {
        if (!Array.isArray(projects)) return false

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(projects)
        )

        return true

    } catch (error) {
        console.error('Error saving projects:', error)
        return false
    }
}
// INCREASE PROJECT MEMBER COUNT
export const addProjectMember = (projectId) => {
    const projects = getProjects()

    const projectIndex = projects.findIndex(
        project => String(project.id) === String(projectId)
    )

    if (projectIndex === -1) {
        return { success: false, message: 'Project not found' }
    }

    const project = projects[projectIndex]

    const currentMembers = Number(
        project.currentMembers ?? project.members ?? 1
    )

    const teamSize = Number(project.teamSize) || 1

    if (currentMembers >= teamSize) {
        return { success: false, message: 'Team is already full' }
    }

    const updatedProjects = projects.map(item =>
        String(item.id) === String(projectId)
            ? {
                ...item,
                currentMembers: currentMembers + 1
            }
            : item
    )

    const saved = saveProjects(updatedProjects)

    return {
        success: saved,
        message: saved ? 'Member added successfully' : 'Unable to update project'
    }
}
// ADD NEW PROJECT
export const addProject = (projectData) => {
    try {
        if (!projectData) return null

        const title = projectData.title?.trim()
        const description = projectData.description?.trim()
        const skillsInput = projectData.skills?.trim()

        if (!title || !description || !skillsInput || !projectData.category) {
            return null
        }

        const skills = [
            ...new Set(
                skillsInput
                    .split(',')
                    .map(skill => skill.trim())
                    .filter(Boolean)
            )
        ]

        if (skills.length === 0) return null

        const projects = getProjects()

        const initials = title
            .split(/\s+/)
            .slice(0, 2)
            .map(word => word.charAt(0).toUpperCase())
            .join('')

        const newProject = {
            id: `project-${Date.now()}`,
            title,
            description,
            category: projectData.category,
            skills,
            members: 1,
            currentMembers: 1,
            teamSize: Number(projectData.teamSize) || 3,
            duration: projectData.duration || 'Not specified',
            availability: projectData.availability || 'Flexible',
            initials,
            role: 'Creator',
            status: 'Active',
            isMine: true
        }

        const updatedProjects = [newProject, ...projects]

        const saved = saveProjects(updatedProjects)

        return saved ? newProject : null

    } catch (error) {
        console.error('Error creating project:', error)
        return null
    }
}

// GET PROJECT BY ID
export const getProjectById = (id) => {
    return getProjects().find(
        project => String(project.id) === String(id)
    ) || null
}

// DELETE PROJECT
export const deleteProject = (id) => {
    const projects = getProjects()

    const updatedProjects = projects.filter(
        project => String(project.id) !== String(id)
    )

    return saveProjects(updatedProjects)
}
