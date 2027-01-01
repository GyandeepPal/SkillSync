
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
        if (!Array.isArray(requests)) return false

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

// Add or resend join request
export const addJoinRequest = (project) => {
    if (!project || !project.id) {
        return {
            success: false,
            status: null,
            message: 'Invalid project'
        }
    }

    const requests = getRequests()

    const existingRequest = requests.find(
        request =>
            request.type === 'sent' &&
            String(request.projectId) === String(project.id) &&
            ['Pending', 'Accepted'].includes(request.status)
    )

    // Prevent duplicate active requests
    if (existingRequest) {
        return {
            success: false,
            status: existingRequest.status,
            message: 'Request already exists'
        }
    }

    // Find previously rejected request
    const rejectedRequest = requests.find(
        request =>
            request.type === 'sent' &&
            String(request.projectId) === String(project.id) &&
            request.status === 'Rejected'
    )

    let updatedRequests

    if (rejectedRequest) {
        // Resend by updating the rejected request
        updatedRequests = requests.map(request =>
            String(request.id) === String(rejectedRequest.id)
                ? {
                    ...request,
                    projectTitle: project.title,
                    status: 'Pending',
                    skills: ['React', 'JavaScript']
                }
                : request
        )
    } else {
        // Create a new request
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

        updatedRequests = [...requests, newRequest]
    }

    const saved = saveRequests(updatedRequests)

    return {
        success: saved,
        status: saved ? 'Pending' : null,
        message: saved ? 'Request sent successfully' : 'Unable to save request'
    }
}

// Update received request status
export const updateRequestStatus = (requestId, status) => {
    if (!['Accepted', 'Rejected'].includes(status)) {
        return getRequests()
    }

    const requests = getRequests()

    const updatedRequests = requests.map(request =>
        String(request.id) === String(requestId) &&
        request.type === 'received' &&
        request.status === 'Pending'
            ? { ...request, status }
            : request
    )

    saveRequests(updatedRequests)

    return updatedRequests
}
