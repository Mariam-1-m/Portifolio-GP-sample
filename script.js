let globalProjects = [];

document.addEventListener('DOMContentLoaded', async () => {
    globalProjects = await fetchProjectsAPI();
    renderProjectCards(globalProjects);
    renderSkillsSection();
});

function renderProjectCards(projects) {
    const projectCardsContainer = document.getElementById('projectCards');
    if (projectCardsContainer) {
        projectCardsContainer.innerHTML = '';
        projects.forEach(project => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <h3>${project.title}</h3>
                <p>Tech Stack: ${project.tech_stack}</p>
                <a href="${project.github_link}" target="_blank">GitHub</a>
                <p>Description: ${project.description}</p>
            `;
            projectCardsContainer.appendChild(card);
        });
    }
}

function renderSkillsSection() {
    const skillsList = document.getElementById('skillsList');
    if (skillsList) {
        skillsList.innerHTML = `
            <li>HTML/CSS</li>
            <li>JavaScript</li>
            <li>Node.js</li>
            <li>SQL</li>
        `;
    }
}

async function handleContactMeForm(event) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    const messageData = {
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message')
    };
    await createContactMessageAPI(messageData);
    alert('Message sent successfully!');
    form.reset();
}