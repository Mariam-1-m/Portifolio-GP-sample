let globalProjects = [];
let globalContactMessages = [];

document.addEventListener('DOMContentLoaded', async () => {
    globalProjects = await fetchProjectsAPI();
    globalContactMessages = await fetchContactMessagesAPI();
    renderProjectForm();
    renderProjectDataGrid(globalProjects);
    renderContactMessageDataGrid(globalContactMessages);
});

function renderProjectForm() {
    const projectForm = document.getElementById('projectAdminForm');
    if (projectForm) {
        projectForm.reset();
        delete projectForm.dataset.editId;
    }
}

function renderProjectDataGrid(projects) {
    const projectsGridContainer = document.getElementById('projectsGrid');
    if (projectsGridContainer) {
        projectsGridContainer.innerHTML = '';
        projects.forEach(project => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <h3>${project.title}</h3>
                <p>Tech Stack: ${project.tech_stack}</p>
                <a href="${project.github_link}" target="_blank">GitHub</a>
                <p>Description: ${project.description}</p>
                <button onclick="handleEditProject(${project.id})">Edit</button>
                <button onclick="handleDeleteProject(${project.id})">Delete</button>
            `;
            projectsGridContainer.appendChild(card);
        });
    }
}

function renderContactMessageDataGrid(messages) {
    const contactMessagesGridContainer = document.getElementById('contactMessagesGrid');
    if (contactMessagesGridContainer) {
        contactMessagesGridContainer.innerHTML = '';
        messages.forEach(message => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <h3>${message.name}</h3>
                <p>Email: ${message.email}</p>
                <p>Message: ${message.message}</p>
                <button onclick="handleDeleteContactMessage(${message.id})">Delete</button>
            `;
            contactMessagesGridContainer.appendChild(card);
        });
    }
}

async function handleProjectFormSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    const projectData = {
        title: formData.get('title'),
        tech_stack: formData.get('tech_stack'),
        github_link: formData.get('github_link'),
        description: formData.get('description')
    };

    if (form.dataset.editId) {
        await updateProjectAPI(form.dataset.editId, projectData);
        delete form.dataset.editId;
    } else {
        await createProjectAPI(projectData);
    }

    alert('Project saved successfully!');
    window.location.reload();
}

async function handleEditProject(id) {
    const project = globalProjects.find(p => p.id === id);
    if (project) {
        const projectForm = document.getElementById('projectAdminForm');
        projectForm.dataset.editId = id;
        projectForm.elements.title.value = project.title;
        projectForm.elements.tech_stack.value = project.tech_stack;
        projectForm.elements.github_link.value = project.github_link;
        projectForm.elements.description.value = project.description;
    }
}

async function handleDeleteProject(id) {
    await deleteProjectAPI(id);
    window.location.reload();
}

async function handleDeleteContactMessage(id) {
    await deleteContactMessageAPI(id);
    window.location.reload();
}