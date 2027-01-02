import { formatTechList, createElement } from "./utils.js";

export default function renderProjects(projects, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = "";

  projects.forEach((project) => {
    const card = createElement("div", "card project-card");
    const title = createElement("h3", "", project.title);
    const desc = createElement("p", "", project.description);
    const tech = createElement("p", "", `Tech: ${formatTechList(project.tech)}`);

    const link = createElement("a", "btn btn-secondary", "View Details");
    link.href = project.link;

    card.append(title, desc, tech, link);
    container.appendChild(card);
  });
}