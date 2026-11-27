// Stage state stays in memory: no storage API or framework is needed.
const outsideStage = document.querySelector('.landing');
const lobbyStage = document.querySelector('#lobby');
const frontDoor = document.querySelector('.front-door');
const doorStatus = document.querySelector('#door-status');
const lobbyHeading = document.querySelector('#lobby-title');
const backOutsideButton = document.querySelector('#backOutside');
const walkToCorridorButton = document.querySelector('#walkToCorridor');
const projectStop = document.querySelector('#projects');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const entranceDuration = 620;

function arriveInLobby() {
  outsideStage.hidden = true;
  lobbyStage.hidden = false;
  lobbyStage.classList.add('is-arriving');
  lobbyHeading.focus({ preventScroll: true });
  window.setTimeout(() => lobbyStage.classList.remove('is-arriving'), 500);
}

frontDoor.addEventListener('click', () => {
  // Ignore a rapid second activation while the zoom-through transition is running.
  if (!lobbyStage.hidden || outsideStage.classList.contains('is-entering')) return;

  frontDoor.setAttribute('aria-expanded', 'true');
  frontDoor.setAttribute('aria-label', 'The front door is opening');
  doorStatus.textContent = 'The front door opens. Entering the lobby.';

  if (prefersReducedMotion.matches) {
    arriveInLobby();
    return;
  }

  outsideStage.classList.add('is-entering');
  window.setTimeout(arriveInLobby, entranceDuration);
});

backOutsideButton.addEventListener('click', () => {
  lobbyStage.hidden = true;
  lobbyStage.classList.remove('is-arriving');
  outsideStage.hidden = false;
  outsideStage.classList.remove('is-entering');
  frontDoor.setAttribute('aria-expanded', 'false');
  frontDoor.setAttribute('aria-label', 'Open the front door');
  doorStatus.textContent = 'You stepped back outside.';
  frontDoor.focus({ preventScroll: true });
});

walkToCorridorButton.addEventListener('click', () => {
  projectStop.scrollIntoView({
    behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
    block: 'start'
  });
});
