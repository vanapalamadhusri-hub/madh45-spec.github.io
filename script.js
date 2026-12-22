import { projects } from "./data/projects.js";

const projectGrid = document.getElementById("projectGrid");

projects.forEach((project) => {

    const card = document.createElement("article");

    card.className = "project-card";

    card.innerHTML = `
        <span class="project-number">
            ${project.number} / ${project.status}
        </span>

        <h3>${project.title}</h3>

        <p>${project.description}</p>

        <span class="project-category">
            ${project.category}
        </span>
    `;

    projectGrid.appendChild(card);

});