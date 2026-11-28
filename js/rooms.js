// Rooms and the project index are generated from the same facts used in the corridor.
(() => {
  const projects = window.PORTFOLIO_PROJECTS;
  const repositoryBase = window.REPOSITORY_BASE_URL;
  const corridor = document.querySelector("#projects");
  const roomStage = document.querySelector("#roomsStage");
  const roomContainer = document.querySelector("#roomPanels");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const allProjectsList = document.querySelector("#allProjectsList");
  if (Array.isArray(projects) && allProjectsList) {
    projects.forEach((project) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = `${repositoryBase}${project.slug}`;
      link.textContent = project.name;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      item.append(link);
      allProjectsList.append(item);
    });
  }

  if (!Array.isArray(projects) || !corridor || !roomStage || !roomContainer) return;

  const panels = new Map();
  let activePanel = null;
  let activeDoor = null;
  let isTransitioning = false;
  const doorSwingDuration = 420;

  function appendText(parent, tagName, className, text) {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    element.textContent = text;
    parent.append(element);
    return element;
  }

  function buildRoom(project, index) {
    const number = index + 1;
    const panel = document.createElement("section");
    panel.className = "project-room";
    panel.id = `room-${number}`;
    panel.hidden = true;
    panel.setAttribute("aria-labelledby", `room-title-${number}`);

    const header = document.createElement("header");
    header.className = "room-header";
    appendText(header, "p", "room-kicker", `Project room · Room ${number}`);
    const title = appendText(header, "h2", "", project.name);
    title.id = `room-title-${number}`;
    title.tabIndex = -1;
    appendText(header, "p", "room-summary", project.summary);
    panel.append(header);

    const layout = document.createElement("div");
    layout.className = "room-layout";

    const figure = document.createElement("figure");
    figure.className = "project-frame";
    const image = document.createElement("img");
    image.src = "assets/project-screenshot-placeholder.svg";
    image.alt = `TODO: replace with a screenshot of ${project.name}.`;
    image.width = 800;
    image.height = 500;
    image.loading = "lazy";
    image.decoding = "async";
    figure.append(image);
    appendText(figure, "figcaption", "", "Screenshot placeholder — replace with a project image.");
    layout.append(figure);

    const details = document.createElement("div");
    details.className = "room-details";
    const description = document.createElement("section");
    appendText(description, "h3", "", "What this project does");
    appendText(description, "p", "", project.description);
    details.append(description);

    const technologySection = document.createElement("section");
    appendText(technologySection, "h3", "", "Technology");
    const technologyList = document.createElement("ul");
    technologyList.className = "project-tech-list";
    project.technologies.forEach((technology) => appendText(technologyList, "li", "", technology));
    technologySection.append(technologyList);
    details.append(technologySection);

    const limitation = document.createElement("aside");
    limitation.className = "project-limitation";
    appendText(limitation, "h3", "", "Honest note");
    appendText(limitation, "p", "", project.limitation);
    details.append(limitation);

    const actions = document.createElement("nav");
    actions.className = "room-actions";
    actions.setAttribute("aria-label", `Actions for ${project.name}`);
    const repositoryLink = document.createElement("a");
    repositoryLink.className = "room-action";
    repositoryLink.href = `${repositoryBase}${project.slug}`;
    repositoryLink.target = "_blank";
    repositoryLink.rel = "noopener noreferrer";
    repositoryLink.textContent = "View repo on GitHub";
    actions.append(repositoryLink);
    const backButton = document.createElement("button");
    backButton.className = "room-action room-action--secondary";
    backButton.type = "button";
    backButton.textContent = "Back to corridor";
    backButton.addEventListener("click", leaveRoom);
    actions.append(backButton);
    details.append(actions);

    layout.append(details);
    panel.append(layout);
    const floorLine = document.createElement("div");
    floorLine.className = "room-floor";
    floorLine.setAttribute("aria-hidden", "true");
    panel.append(floorLine);
    roomContainer.append(panel);
    panels.set(panel.id, panel);
  }

  projects.forEach(buildRoom);

  function showRoom() {
    if (!activeDoor) return;
    activePanel = panels.get(activeDoor.dataset.roomId);
    if (!activePanel) return;

    corridor.hidden = true;
    roomStage.hidden = false;
    panels.forEach((panel) => {
      panel.hidden = panel !== activePanel;
      panel.classList.remove("is-arriving");
    });
    isTransitioning = false;

    window.requestAnimationFrame(() => {
      activePanel.classList.add("is-arriving");
      activePanel.querySelector("h2").focus();
    });
  }

  function openRoom(door) {
    if (isTransitioning || activePanel) return;
    const roomId = door.dataset.roomId;
    if (!panels.has(roomId)) return;

    isTransitioning = true;
    activeDoor = door;
    activeDoor.setAttribute("aria-expanded", "true");
    activeDoor.classList.add("is-opening");

    if (reducedMotion.matches) {
      showRoom();
    } else {
      window.setTimeout(showRoom, doorSwingDuration);
    }
  }

  function leaveRoom() {
    if (!activePanel || isTransitioning) return;
    activePanel.classList.remove("is-arriving");
    activePanel.hidden = true;
    roomStage.hidden = true;
    corridor.hidden = false;
    activeDoor.classList.remove("is-opening");
    activeDoor.setAttribute("aria-expanded", "false");
    const doorToFocus = activeDoor;
    activePanel = null;
    activeDoor = null;
    doorToFocus.focus();
  }

  corridor.addEventListener("click", (event) => {
    const door = event.target.closest(".door-scene[data-room-id]");
    if (door) openRoom(door);
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && activePanel && !isTransitioning) {
      event.preventDefault();
      leaveRoom();
    }
  });
})();
