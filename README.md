# Razwan's house — portfolio

A black-and-white portfolio designed as a walk through a small house: the front door leads to an introduction, a six-door hallway, then one project room per repository. Soft monochrome light, hand-printed SVG textures, room plaques, and door transitions carry the same visual language through the site.

The project uses only plain HTML, CSS, inline/reusable SVG, and vanilla JavaScript. There is no framework, package install, build step, storage API, or required external asset.

## Run locally

Open `index.html` directly in a browser, or serve this folder with any static HTTP server. All asset URLs are relative to the project root. The screenshot displayed in each project room is intentionally a gray TODO placeholder; replace its image source in `js/rooms.js` with the actual screenshot when one is available, and update its alt text to describe that image.

## Publish with GitHub Pages

The site is prepared for the user-site repository `razwanislamrifat-source.github.io`, which serves from `https://razwanislamrifat-source.github.io/`. To publish it from your own GitHub repository:

This workspace version has not been pushed to that repository and is not live on GitHub Pages yet.

1. Put the contents of this project at the repository root and merge the reviewed work into the branch you intend to publish (usually `main`).
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and the `/ (root)` folder, then save.
4. Wait for GitHub Pages to finish its deployment; verify the published URL from the Pages settings.

There is no build command to configure. A local Preview or Git commit is not itself a GitHub Pages deployment.

## Project structure

```text
index.html                         Semantic page shell and all walkthrough stages
css/
  base.css                         Palette, typography, focus and shared layout
  house.css                        Landing-page monochrome glow and animation
  lobby.css                        Introduction, skills shelf and contact board
  corridor.css                     Horizontal snap corridor, doors and floor map
  rooms.css                        Project-room layout and door transitions
js/
  data.js                          Single source for six supplied project records
  main.js                          Outside-to-lobby stage transition
  corridor.js                      Data-driven doors, scroll state, and mini-map
  rooms.js                         Room rendering, project list, and room navigation
assets/
  house.svg                        Reusable hand-printed house illustration
  favicon.svg                      Monochrome house icon
  project-screenshot-placeholder.svg Gray replaceable project-image placeholder
TODO.md                            Phase checklist
```

## Walkthrough controls

- Open the front door or choose **Skip to projects**.
- In the corridor, scroll horizontally, swipe on a phone, use the previous/next buttons, or focus the hallway and use the left/right arrow keys. The floor plan jumps directly to any room.
- Activate a door with Enter/Space or pointer input to open its room. Use **Back to corridor** or Escape to leave the room.
- Animations respect `prefers-reduced-motion`; room transitions become immediate and decorative pulses are disabled.

## Project facts and contact details

Project names, descriptions, technologies, and limitations come only from the supplied brief and are stored in `js/data.js`. Missing LinkedIn, email, and project screenshots are clearly marked TODO; this portfolio does not invent them. Use the **All projects** links at the bottom as a direct repository fallback.
