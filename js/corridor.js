// Build the hallway and its mini-map from the same data used by the project rooms.
(() => {
  const projects = window.PORTFOLIO_PROJECTS;
  const track = document.querySelector("#corridorTrack");
  const floorMap = document.querySelector("#floorMap");
  const status = document.querySelector("#roomStatus");
  const previousButton = document.querySelector("#previousRoom");
  const nextButton = document.querySelector("#nextRoom");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!Array.isArray(projects) || !track || !floorMap) return;

  const doors = [];
  const mapButtons = [];
  let currentIndex = 0;

  function addText(parent, tagName, className, text) {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    element.textContent = text;
    parent.append(element);
    return element;
  }

  projects.forEach((project, index) => {
    const roomNumber = index + 1;
    const roomLabel = `Room ${roomNumber}`;

    const stop = document.createElement("article");
    stop.className = "corridor-stop";
    stop.id = `corridor-room-${roomNumber}`;
    stop.setAttribute("role", "listitem");
    stop.setAttribute("aria-labelledby", `corridor-title-${roomNumber}`);

    const scene = document.createElement("button");
    scene.type = "button";
    scene.className = "door-scene";
    scene.setAttribute("aria-label", `Open ${roomLabel}: ${project.name}`);
    scene.setAttribute("aria-expanded", "false");
    scene.setAttribute("aria-controls", `room-${roomNumber}`);
    scene.dataset.roomId = `room-${roomNumber}`;
    const surround = document.createElement("div");
    surround.className = "door-surround";
    surround.setAttribute("aria-hidden", "true");
    const leaf = document.createElement("div");
    leaf.className = "door-leaf";
    addText(leaf, "span", "door-number", String(roomNumber).padStart(2, "0"));
    const handle = document.createElement("span");
    handle.className = "door-handle";
    leaf.append(handle);
    surround.append(leaf);
    scene.append(surround);
    stop.append(scene);

    const plaque = document.createElement("div");
    plaque.className = "room-plaque";
    addText(plaque, "p", "room-number", roomLabel);
    addText(plaque, "h3", "room-title", project.name).id = `corridor-title-${roomNumber}`;
    stop.append(plaque);
    track.append(stop);
    doors.push(stop);

    const mapItem = document.createElement("li");
    const mapButton = document.createElement("button");
    mapButton.type = "button";
    mapButton.className = "floor-map__room";
    mapButton.setAttribute("aria-label", `Go to ${roomLabel}: ${project.name}`);
    addText(mapButton, "span", "floor-map__number", String(roomNumber).padStart(2, "0"));
    mapButton.addEventListener("click", () => goToRoom(index));
    mapItem.append(mapButton);
    floorMap.append(mapItem);
    mapButtons.push(mapButton);
  });

  function updateCurrentRoom(index) {
    currentIndex = Math.max(0, Math.min(index, doors.length - 1));
    doors.forEach((door, doorIndex) => {
      door.classList.toggle("is-current", doorIndex === currentIndex);
    });
    mapButtons.forEach((button, buttonIndex) => {
      if (buttonIndex === currentIndex) {
        button.setAttribute("aria-current", "location");
      } else {
        button.removeAttribute("aria-current");
      }
    });
    if (status) {
      status.textContent = `Room ${currentIndex + 1} of ${projects.length}: ${projects[currentIndex].name}`;
    }
    if (previousButton) previousButton.disabled = currentIndex === 0;
    if (nextButton) nextButton.disabled = currentIndex === doors.length - 1;
  }

  function goToRoom(index) {
    const targetIndex = Math.max(0, Math.min(index, doors.length - 1));
    doors[targetIndex].scrollIntoView({
      behavior: reducedMotion.matches ? "auto" : "smooth",
      block: "nearest",
      inline: "center"
    });
    updateCurrentRoom(targetIndex);
  }

  previousButton?.addEventListener("click", () => goToRoom(currentIndex - 1));
  nextButton?.addEventListener("click", () => goToRoom(currentIndex + 1));

  // Arrow keys work after the visitor focuses the scrollable hallway itself.
  track.addEventListener("keydown", (event) => {
    if (event.target !== track) return;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      goToRoom(currentIndex + (event.key === "ArrowRight" ? 1 : -1));
    }
  });

  // Measure the visual center rather than intersection ratio: at the ends of
  // a horizontal strip, more than one door can be visible at once.
  function syncCurrentRoomToCenter() {
    const center = track.getBoundingClientRect().left + track.clientWidth / 2;
    const closestIndex = doors.reduce((bestIndex, door, index) => {
      const rect = door.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - center);
      const bestRect = doors[bestIndex].getBoundingClientRect();
      const bestDistance = Math.abs(bestRect.left + bestRect.width / 2 - center);
      return distance < bestDistance ? index : bestIndex;
    }, 0);
    updateCurrentRoom(closestIndex);
  }

  let scrollUpdateScheduled = false;
  function scheduleCurrentRoomUpdate() {
    if (scrollUpdateScheduled) return;
    scrollUpdateScheduled = true;
    window.requestAnimationFrame(() => {
      syncCurrentRoomToCenter();
      scrollUpdateScheduled = false;
    });
  }

  track.addEventListener("scroll", scheduleCurrentRoomUpdate, { passive: true });

  // IntersectionObserver keeps the check light while a visitor swipes;
  // the same center-based measurement is used in every browser.
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(scheduleCurrentRoomUpdate, { root: track, threshold: 0.1 });
    doors.forEach((door) => observer.observe(door));
  }

  updateCurrentRoom(0);
  window.requestAnimationFrame(scheduleCurrentRoomUpdate);
})();
