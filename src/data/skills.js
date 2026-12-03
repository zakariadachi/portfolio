export const SKILL_CATEGORIES = [
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Core focus — APIs, security & business logic',
    featured: true,
    items: [
      { name: 'Java', icon: 'java', priority: true },
      { name: 'Spring Boot', icon: 'spring', priority: true },
      { name: 'Spring Security', icon: 'security', priority: true },
      { name: 'REST APIs', icon: 'api', priority: true },
      { name: 'PHP', icon: 'php', priority: false },
      { name: 'Laravel', icon: 'laravel', priority: false },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Structured SPAs & responsive interfaces',
    featured: false,
    items: [
      { name: 'Angular', icon: 'angular', priority: true },
      { name: 'React', icon: 'react', priority: false },
      { name: 'JavaScript', icon: 'javascript', priority: false },
      { name: 'HTML', icon: 'html', priority: false },
      { name: 'CSS', icon: 'css', priority: false },
      { name: 'Tailwind CSS', icon: 'tailwind', priority: false },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Relational modeling & query optimization',
    featured: false,
    items: [
      { name: 'PostgreSQL', icon: 'postgresql', priority: true },
      { name: 'MySQL', icon: 'mysql', priority: false },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & DevOps',
    subtitle: 'Build, containerization & API documentation',
    featured: false,
    items: [
      { name: 'Docker', icon: 'docker', priority: true },
      { name: 'Maven', icon: 'maven', priority: false },
      { name: 'Git', icon: 'git', priority: false },
      { name: 'GitHub', icon: 'github', priority: false },
      { name: 'Postman', icon: 'postman', priority: false },
      { name: 'Swagger', icon: 'swagger', priority: false },
    ],
  },
]
