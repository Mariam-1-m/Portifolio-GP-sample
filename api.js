const API_URL = 'http://localhost:8000';

async function fetchProjectsAPI() {
    const response = await fetch(`${API_URL}/projects`);
    return response.json();
}

async function createProjectAPI(projectData) {
    const response = await fetch(`${API_URL}/projects`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(projectData)
    });
    return response.json();
}

async function getProjectAPI(id) {
    const response = await fetch(`${API_URL}/projects/${id}`);
    return response.json();
}

async function updateProjectAPI(id, projectData) {
    const response = await fetch(`${API_URL}/projects/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(projectData)
    });
    return response.json();
}

async function deleteProjectAPI(id) {
    await fetch(`${API_URL}/projects/${id}`, { method: 'DELETE' });
}

async function fetchContactMessagesAPI() {
    const response = await fetch(`${API_URL}/contact-messages`);
    return response.json();
}

async function createContactMessageAPI(messageData) {
    const response = await fetch(`${API_URL}/contact-messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(messageData)
    });
    return response.json();
}

async function getContactMessageAPI(id) {
    const response = await fetch(`${API_URL}/contact-messages/${id}`);
    return response.json();
}

async function deleteContactMessageAPI(id) {
    await fetch(`${API_URL}/contact-messages/${id}`, { method: 'DELETE' });
}