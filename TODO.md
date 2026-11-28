# Portfolio implementation checklist

## Phase 1 — Outside landing and front door
- [x] Show a full-screen black-and-white textured house with a short title, “Razwan's house,” and the one-line tagline, “Walk in to see what I've built.”
- [x] Draw the pitched roof, chimney, windows, brick or siding texture, path to the door, and clearly visible front door as inline SVG so it stays sharp at every size and can be animated.
- [x] Make the front door clickable and keyboard reachable as a real `<a>` or `<button>`. Add a subtle interaction hint animation (door handle glow or door opens a crack).
- [x] Include a small visible “Skip to projects” link that jumps straight to the corridor.

## Phase 2 — Lobby introduction
- [x] Clicking the door plays a transition (the door swings open, the view zooms in, then fades into the lobby).
- [x] Show an intro in a “framed picture on the wall” style with name and role: “Razwan, CSE diploma student, aspiring DevOps engineer.”
- [x] Include 3 to 4 short paragraphs about what Razwan does, is learning, and wants in a role.
- [x] Include a skills shelf listing Docker, Terraform, Jenkins, SonarQube, Kubernetes (Minikube), AWS (LocalStack), Python, Django, PostgreSQL, GitHub Actions, Linux, and Git.
- [x] Include a mailbox- or noticeboard-styled contact area with GitHub `https://github.com/razwanislamrifat-source`, LinkedIn and email clearly marked as TODO placeholders, and a “Walk down the corridor” button.

## Phase 3 — Corridor and project data
- [x] Show a long single-floor corridor as a horizontal strip. On desktop visitors scroll sideways or use arrow keys; on mobile they swipe.
- [x] Use CSS scroll-snap so each door snaps into the center.
- [x] Build a door and plaque from project data for each of six repositories, with project name and room number (for example, “Room 1”).
- [x] Add a simple top-down mini floor plan in a corner that highlights the current room and lets visitors jump to any room.
- [x] Store all content in one `js/data.js` file and build the corridor and rooms by looping over that data. The repository base URL is `https://github.com/razwanislamrifat-source/`.

## Phase 4 — Rooms and transitions
- [x] Clicking a door opens that room with a door-swing transition and a room panel.
- [x] Each room panel contains project title, one-sentence summary, longer description of the problem/build/learning, technology tags, an honest limitations note, a replaceable screenshot placeholder `<img>` with gray placeholder, “View repo on GitHub” and “Back to corridor” buttons.
- [x] Make each room feel like a room using a floor line, back-wall texture, and the displayed project as furniture or a framed item.
- [x] Include these six projects and supplied facts without inventing project facts:
  1. `enterprise-cicd-eks-terraform` — Summary: “A full 9-stage Jenkins CI/CD pipeline.” Tech: Jenkins, SonarQube, Docker, Kubernetes (Minikube), Terraform. Description: builds, scans, containerizes, pushes and deploys an application through nine pipeline stages, including code quality analysis with SonarQube and deployment to Kubernetes. Honest note: runs locally on Minikube; repo name mentions EKS because the Terraform code targets EKS, but the pipeline was demonstrated on Minikube.
  2. `django-rest-taskmanager` — Summary: “A production-style task manager REST API.” Tech: Django REST Framework, JWT authentication, PostgreSQL, Docker, GitHub Actions, Trivy. Description: a REST API with token-based authentication, a PostgreSQL database, containerized with Docker and tested automatically through GitHub Actions CI with security scanning. Honest note: a task summary endpoint is still in progress.
  3. `github-repo-analyzer-with-aws-cicd` — Summary: “A Django app that analyzes GitHub repos with metadata and LLM analysis.” Tech: Django, PostgreSQL, Gemini LLM integration, Docker Compose, LocalStack, Terraform, GitHub Actions (OIDC), Trivy. Description: fetches repo metadata, runs LLM analysis, and includes Terraform infrastructure (VPC, RDS, IAM, ECS Fargate, ALB, Secrets Manager, CloudWatch) with a CI/CD pipeline using OIDC and Trivy scanning. Honest note: LocalStack's free tier does not support ECR push or ECS task registration, so the full deployment is simulated.
  4. `Java-Login-App-devops-` — Summary: “A Spring Boot login application.” Tech: Java, Spring Boot, MySQL, Docker Compose. Description: a login app with a MySQL database, fully containerized with Docker Compose and prepared for AWS deployment. Honest note: one of Razwan's first projects, kept as a foundation piece.
  5. `Scalable-AWS-VPC-Architecture-webpage` — Summary: “An AWS VPC architecture built and explained on a webpage.” Tech: AWS (via LocalStack), VPC, subnets, IAM, EC2, S3, CloudWatch, HTML. Description: a simulated cloud network with public and private subnets, access roles, compute, storage and monitoring, documented in a web page. Honest note: built on LocalStack, not a live AWS account.
  6. `devops-prime-portfolio-razwan` — Summary: “My learning log and roadmap.” Tech: Markdown, Git. Description: a log of Razwan's DevOps learning plan and progress. Honest note: being updated to match current work.

## Phase 5 — Accessibility, delivery and documentation
- [ ] Use plain HTML, CSS and vanilla JavaScript only: no frameworks and no build step. The site runs by opening `index.html` and deploys to GitHub Pages as-is.
- [ ] Use only `cdnjs.cloudflare.com` or Google Fonts for external resources, and only if truly needed; prefer zero dependencies.
- [ ] Design mobile-first for a 380px-wide phone, then enhance for tablet and desktop with media queries.
- [ ] Use Flexbox, Grid, CSS custom properties for the black/white palette, and `scroll-snap-type` for the corridor.
- [ ] Prefer CSS transitions and keyframes; use JavaScript only for state changes (opening doors, switching stages). Respect `prefers-reduced-motion`: skip door animations and switch stages instantly when requested.
- [ ] Use semantic HTML (`header`, `main`, `section`, `nav`, `button`, `a`), visible focus outlines, full keyboard navigation (Enter to open a door, Escape to leave a room, arrow keys in the corridor), `alt` text on images, `aria-label` on icon-only buttons, and sufficient contrast.
- [ ] Keep the whole site under 1 MB, use lazy-loaded screenshots, and avoid layout shift.
- [ ] Do not use storage APIs; keep state in JavaScript variables.
- [ ] Include SEO basics: proper `<title>`, meta description, Open Graph tags, and favicon.
- [ ] Include a plain “All projects” list (simple text links to each repo) at the very bottom so a recruiter can always reach the repos in two taps.
- [ ] Create the requested structure: `index.html`; `css/base.css`, `css/house.css`, `css/lobby.css`, `css/corridor.css`, `css/rooms.css`; `js/data.js`, `js/main.js`, `js/corridor.js`, `js/rooms.js`; `assets/house.svg`, `assets/favicon.svg`; `.gitignore`; `README.md`.
- [ ] README explains the project, design idea, how to run locally and how it is deployed.
- [ ] Do not invent facts about projects, jobs, certifications or contact details. Use only supplied data; mark missing LinkedIn URL, email and screenshots clearly as TODO placeholders.
