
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

// Get all projects
export const getProjects = () => {
    try {
        const storedProjects = localStorage.getItem(STORAGE_KEY)

        if (storedProjects) {
            return JSON.parse(storedProjects)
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

// Save projects
export const saveProjects = (projects) => {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(projects)
    )
}

// Add new project
export const addProject = (projectData) => {
    const projects = getProjects()

    const newProject = {
        id: `project-${Date.now()}`,
        title: projectData.title.trim(),
        description: projectData.description.trim(),
        category: projectData.category,
        skills: projectData.skills
            .split(',')
            .map(skill => skill.trim())
            .filter(Boolean),
        members: 1,
        currentMembers: 1,
        teamSize: Number(projectData.teamSize),
        duration: projectData.duration || 'Not specified',
        availability: projectData.availability || 'Flexible',
        initials: projectData.title
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map(word => word[0].toUpperCase())
            .join(''),
        role: 'Creator',
        status: 'Active',
        isMine: true
    }

    saveProjects([newProject, ...projects])

    return newProject
}
