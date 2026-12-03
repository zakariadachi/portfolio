/**
 * Featured projects.
 * Note: Only verified facts are displayed. Any unverified GitHub repo URL,
 * live demo URL, or feature list is explicitly marked to be confirmed.
 */
export const PROJECTS = [
  {
    id: 'covoiturage',
    name: 'Covoiturage',
    subtitle: 'Java / Spring Boot Carpooling Application',
    status: 'Backend / Full Stack',
    statusTone: 'primary',
    description:
      'Carpooling application built with Java and Spring Boot, backed by PostgreSQL with Liquibase schema migrations and containerized with Docker.',
    problem:
      'Providing a structured backend service for ride-sharing workflows with version-controlled database schemas and reproducible deployment.',
    features: [
      'RESTful backend architecture powered by Java & Spring Boot',
      'Database versioning and migrations managed with Liquibase on PostgreSQL',
      'Containerized development and runtime environment using Docker',
    ],
    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'Liquibase', 'Docker'],
    // TODO: Confirm exact GitHub repository URL and detailed implemented features
    githubUrl: null,
    demoUrl: null,
    pendingConfirmation: 'GitHub repository URL & detailed feature list to be confirmed',
  },
  {
    id: 'knowflow-ai',
    name: 'KnowFlow AI',
    subtitle: 'Enterprise Knowledge Management & Search Platform',
    status: 'In Design / Development',
    statusTone: 'wip',
    description:
      'Internal company knowledge management and intelligent search platform currently in design and development, built around a Java / Angular stack with AI integration.',
    problem:
      'Helping teams retrieve and organize internal documentation securely without depending on external public cloud services.',
    features: [
      'Envisaged architecture: On-Premise deployment for internal data control',
      'Planned AI approach: Retrieval-Augmented Generation (RAG)',
      'Target stack: Java backend & Angular frontend with AI integration (work in progress)',
    ],
    tech: ['Java', 'Angular', 'RAG (Planned)', 'On-Premise', 'AI Integration'],
    // TODO: Confirm repository URL if public and update status once milestones are completed
    githubUrl: null,
    demoUrl: null,
    pendingConfirmation: 'Project milestone status & repository link to be confirmed',
  },
  {
    id: 'gearhub',
    name: 'GearHub',
    subtitle: 'Laravel E-Commerce Web Application',
    status: 'Full Stack Web',
    statusTone: 'secondary',
    description:
      'E-commerce web application developed with Laravel, PHP, MySQL, and Tailwind CSS, structured around an MVC backend and relational database.',
    problem:
      'Delivering a clean, responsive online storefront backed by structured relational product and store data.',
    features: [
      'Server-side MVC architecture implemented with PHP and Laravel',
      'Relational database schema managed with MySQL',
      'Responsive user interface styled with Tailwind CSS',
    ],
    tech: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS'],
    // TODO: Confirm exact implemented modules, GitHub repository URL, and live demo link
    githubUrl: null,
    demoUrl: null,
    pendingConfirmation: 'Implemented modules list, GitHub repository URL & demo link to be confirmed',
  },
]
