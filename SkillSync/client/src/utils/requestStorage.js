
const STORAGE_KEY = 'skillsync_requests'

const defaultRequests = [
    {
        id: 'received-1',
        type: 'received',
        name: 'Rahul Kumar',
        initials: 'RK',
        college: 'RGPV University',
        projectId: '1',
        projectTitle: 'E-Commerce Website',
        skills: ['React', 'Node.js'],
        status: 'Pending'
    },
    {
        id: 'received-2',
        type: 'received',
        name: 'Ankit Sharma',
        initials: 'AS',
        college: 'RGPV University',
        projectId: '2',
        projectTitle: 'AI Chatbot',
        skills: ['Python', 'AI'],
        status: 'Pending'
    },
    {
        id: 'received-3',
        type: 'received',
        name: 'Priya Singh',
        initials: 'PS',
        college: 'RGPV University',
        projectId: '3',
        projectTitle: 'Student Management',
        skills: ['JavaScript', 'MongoDB'],
        status: 'Accepted'
    },
    {
        id: 'sent-1',
        type: 'sent',
        name: 'Student',
        initials: 'ST',
        college: 'RGPV University',
        projectId: '4',
        projectTitle: 'Campus Connect',
        skills: ['React', 'CSS'],
        status: 'Pending'
    },
    {
        id: 'sent-2',
        type: 'sent',
        name: 'Student',
        initials: 'ST',
        college: 'RGPV University',
        projectId: '5',
        projectTitle: 'Online Learning Hub',
        skills: ['JavaScript'],
        status: 'Rejected'
    }
]

// Get all requests
export const getRequests = () => {
    try {
        const storedRequests = localStorage.getItem(STORAGE_KEY)

        if (storedRequests !== null) {
            const parsedRequests = JSON.parse(storedRequests)

            return Array.isArray(parsedRequests)
                ? parsedRequests
                : defaultRequests
        }

        saveRequests(defaultRequests)
        return defaultRequests

    } catch (error) {
        console.error('Error reading requests:', error)
        return defaultRequests
    }
}

// Save all requests
export const saveRequests = (requests) => {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(requests)
        )

        return true
    } catch (error) {
        console.error('Error saving requests:', error)
        return false
    }
}

// Get status of a sent request
export const getJoinRequestStatus = (projectId) => {
    const requests = getRequests()

    const existingRequest = requests.find(
        request =>
            request.type === 'sent' &&
            String(request.projectId) === String(projectId) &&
            ['Pending', 'Accepted'].includes(request.status)
    )

    return existingRequest?.status || null
}

// Add new join request
export const addJoinRequest = (project) => {
    const requests = getRequests()

    const existingRequest = requests.find(
        request =>
            request.type === 'sent' &&
            String(request.projectId) === String(project.id) &&
            ['Pending', 'Accepted'].includes(request.status)
    )

    if (existingRequest) {
        return {
            success: false,
            status: existingRequest.status
        }
    }

    const newRequest = {
        id: `sent-${Date.now()}`,
        type: 'sent',
        name: 'Student',
        initials: 'ST',
        college: 'RGPV University',
        projectId: String(project.id),
        projectTitle: project.title,
        skills: ['React', 'JavaScript'],
        status: 'Pending'
    }

    const saved = saveRequests([...requests, newRequest])

    return {
        success: saved,
        status: saved ? 'Pending' : null
    }
}

// Update received request status
export const updateRequestStatus = (requestId, status) => {
    if (!['Accepted', 'Rejected'].includes(status)) {
        return getRequests()
    }

    const requests = getRequests()

    const updatedRequests = requests.map(request =>
        String(request.id) === String(requestId)
            ? { ...request, status }
            : request
    )

    saveRequests(updatedRequests)

    return updatedRequests
}
