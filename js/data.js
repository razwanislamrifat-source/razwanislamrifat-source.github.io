// All project copy comes from the supplied portfolio brief; keep room content in one place.
window.REPOSITORY_BASE_URL = "https://github.com/razwanislamrifat-source/";

window.PORTFOLIO_PROJECTS = Object.freeze([
  Object.freeze({
    slug: "enterprise-cicd-eks-terraform",
    name: "enterprise-cicd-eks-terraform",
    summary: "A full 9-stage Jenkins CI/CD pipeline.",
    description: "Builds, scans, containerizes, pushes and deploys an application through nine pipeline stages, including code quality analysis with SonarQube and deployment to Kubernetes.",
    technologies: Object.freeze(["Jenkins", "SonarQube", "Docker", "Kubernetes (Minikube)", "Terraform"]),
    limitation: "Runs locally on Minikube; the repo name mentions EKS because the Terraform code targets EKS, but the pipeline was demonstrated on Minikube."
  }),
  Object.freeze({
    slug: "django-rest-taskmanager",
    name: "django-rest-taskmanager",
    summary: "A production-style task manager REST API.",
    description: "A REST API with token-based authentication, a PostgreSQL database, containerized with Docker and tested automatically through GitHub Actions CI with security scanning.",
    technologies: Object.freeze(["Django REST Framework", "JWT authentication", "PostgreSQL", "Docker", "GitHub Actions", "Trivy"]),
    limitation: "A task summary endpoint is still in progress."
  }),
  Object.freeze({
    slug: "github-repo-analyzer-with-aws-cicd",
    name: "github-repo-analyzer-with-aws-cicd",
    summary: "A Django app that analyzes GitHub repos with metadata and LLM analysis.",
    description: "Fetches repo metadata, runs LLM analysis, and includes Terraform infrastructure (VPC, RDS, IAM, ECS Fargate, ALB, Secrets Manager, CloudWatch) with a CI/CD pipeline using OIDC and Trivy scanning.",
    technologies: Object.freeze(["Django", "PostgreSQL", "Gemini LLM integration", "Docker Compose", "LocalStack", "Terraform", "GitHub Actions (OIDC)", "Trivy"]),
    limitation: "LocalStack's free tier does not support ECR push or ECS task registration, so the full deployment is simulated."
  }),
  Object.freeze({
    slug: "Java-Login-App-devops-",
    name: "Java-Login-App-devops-",
    summary: "A Spring Boot login application.",
    description: "A login app with a MySQL database, fully containerized with Docker Compose and prepared for AWS deployment.",
    technologies: Object.freeze(["Java", "Spring Boot", "MySQL", "Docker Compose"]),
    limitation: "One of Razwan's first projects, kept as a foundation piece."
  }),
  Object.freeze({
    slug: "Scalable-AWS-VPC-Architecture-webpage",
    name: "Scalable-AWS-VPC-Architecture-webpage",
    summary: "An AWS VPC architecture built and explained on a webpage.",
    description: "A simulated cloud network with public and private subnets, access roles, compute, storage and monitoring, documented in a web page.",
    technologies: Object.freeze(["AWS (via LocalStack)", "VPC", "subnets", "IAM", "EC2", "S3", "CloudWatch", "HTML"]),
    limitation: "Built on LocalStack, not a live AWS account."
  }),
  Object.freeze({
    slug: "devops-prime-portfolio-razwan",
    name: "devops-prime-portfolio-razwan",
    summary: "My learning log and roadmap.",
    description: "A log of Razwan's DevOps learning plan and progress.",
    technologies: Object.freeze(["Markdown", "Git"]),
    limitation: "Being updated to match current work."
  })
]);
