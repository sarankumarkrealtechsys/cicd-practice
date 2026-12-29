export type ProjectId = 'help-desk' | 'sellora' | 'expense-tracker';

export interface ProjectItem {
  id: ProjectId;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  visibility: 'public' | 'internal';
  year: string;
  summary: string;
  repoUrl?: string;
  liveUrl?: string;
  stack: string[];
  linkedSkills: string[];
  highlights: string[];
  architecture: { label: string; detail: string }[];
  metrics: { label: string; value: string }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  type: string;
  stack: string[];
  highlights: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export const PROFILE = {
  name: 'Sarankumar K',
  monogram: 'SK',
  role: 'Junior Software Developer',
  targetRole: 'Seeking SDE 1 Roles',
  location: 'Tiruppur, India',
  email: 'kumarsaran2004@gmail.com',
  phone: '+91 6379891950',
  phoneHref: '+916379891950',
  linkedin: 'https://www.linkedin.com/in/saran-kumar-',
  linkedinLabel: 'linkedin.com/in/saran-kumar-',
  github: 'https://github.com/Sarankumar-dot',
  githubLabel: 'github.com/Sarankumar-dot',
  headline: 'Full-stack software built from schema to screen.',
  summary:
    'Junior Software Developer at Real Tech Systems with a strong foundation in Java, Data Structures & Algorithms, and OOP. I design relational databases, build secure Node.js APIs, and ship responsive React and TypeScript interfaces.',
  resumePath: '/resume.pdf',
} as const;

export const KEY_METRICS = [
  { value: '3', label: 'Full-stack systems shipped' },
  { value: '2', label: 'Industry engineering roles' },
  { value: '10+', label: 'Prisma entities modeled' },
  { value: '8.02', label: 'B.Tech CGPA out of 10' },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'help-desk',
    index: '01',
    title: 'Help Desk',
    subtitle: 'Internal IT Ticketing System',
    category: 'Enterprise Web App & PWA',
    visibility: 'internal',
    year: '2026',
    summary:
      'Web-based IT ticketing platform featuring configurable RBAC, a database-driven workflow status engine, time tracking, and installable PWA support.',
    stack: ['React.js', 'TypeScript', 'Node.js', 'Prisma ORM', 'Tailwind CSS'],
    linkedSkills: [
      'TypeScript',
      'React.js',
      'Node.js',
      'Prisma ORM',
      'Database Design',
      'REST APIs',
      'Responsive Web Design',
      'Git',
      'GitHub',
    ],
    highlights: [
      'Built a web-based IT help desk to raise, assign, track, and close tickets, backed by a permission-based access system with custom roles and granular permissions.',
      'Designed a relational Prisma schema with 10+ entities, including a database-driven dynamic status system that replaced hardcoded enums for multi-team collaboration.',
      'Implemented Progressive Web App support so teams can install and use the help desk across desktop and mobile devices.',
      'Added custom ticket fields, file attachments, and billable time tracking with optimistic concurrency to keep concurrent ticket updates consistent.',
    ],
    architecture: [
      {
        label: 'Access Control',
        detail: 'Dynamic multi-role RBAC with granular permission checks per workflow action.',
      },
      {
        label: 'Data Layer',
        detail: '10+ entity relational Prisma schema with database-backed ticket status transitions.',
      },
      {
        label: 'Client Experience',
        detail: 'Installable PWA with responsive React + TypeScript interface and attachment support.',
      },
      {
        label: 'Concurrency',
        detail: 'Optimistic concurrency controls protecting ticket fields and time-tracking logs.',
      },
    ],
    metrics: [
      { label: 'Entities', value: '10+' },
      { label: 'Access Model', value: 'Custom RBAC' },
      { label: 'Delivery', value: 'PWA Ready' },
    ],
  },
  {
    id: 'sellora',
    index: '02',
    title: 'Sellora',
    subtitle: 'Full Stack Ecommerce Platform',
    category: 'Multi-Role Commerce',
    visibility: 'public',
    year: '2025',
    summary:
      'Scalable MVC ecommerce platform with JWT access and refresh token authentication, seller and admin dashboards, Cloudinary uploads, and Dockerized cloud deployment.',
    repoUrl: 'https://github.com/Sarankumar-dot/Sellora',
    stack: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'JWT', 'Docker'],
    linkedSkills: [
      'JavaScript',
      'SQL',
      'React.js',
      'Responsive Web Design',
      'Node.js',
      'Express.js',
      'REST APIs',
      'Swagger/OpenAPI',
      'JWT Authentication',
      'MySQL',
      'Database Design',
      'Docker',
      'Render',
      'Railway',
      'Git',
      'GitHub',
    ],
    highlights: [
      'Architected a scalable MVC ecommerce backend with RESTful APIs, JWT access and refresh token rotation, role-based authorization, and OTP password reset.',
      'Delivered product and category management, shopping cart, order processing, seller and admin dashboards, Cloudinary media uploads, and Swagger API docs.',
      'Built a responsive React frontend using React Router, TanStack Query, and Tailwind CSS; deployed on Render and Railway with rate limiting and Joi validation.',
    ],
    architecture: [
      {
        label: 'Auth & Security',
        detail: 'Dual-token JWT flow with refresh tokens, RBAC, OTP reset, Joi validation, and rate limiting.',
      },
      {
        label: 'API Structure',
        detail: 'Express.js MVC REST endpoints documented via Swagger/OpenAPI.',
      },
      {
        label: 'State & Routing',
        detail: 'React Router navigation paired with TanStack Query for server-state caching.',
      },
      {
        label: 'Deployment',
        detail: 'Dockerized workflow deployed across Render and Railway with Cloudinary asset storage.',
      },
    ],
    metrics: [
      { label: 'Roles', value: 'Buyer / Seller / Admin' },
      { label: 'Auth', value: 'JWT + OTP' },
      { label: 'Docs', value: 'Swagger' },
    ],
  },
  {
    id: 'expense-tracker',
    index: '03',
    title: 'Expense Tracker',
    subtitle: 'Full Stack Expense Manager',
    category: 'Finance CRUD App',
    visibility: 'public',
    year: '2025',
    summary:
      'Focused full-stack expense tracking application with JWT authentication, email OTP password recovery, and complete CRUD workflows backed by MySQL.',
    repoUrl: 'https://github.com/Sarankumar-dot/ExpenseTracker',
    stack: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'JWT'],
    linkedSkills: [
      'JavaScript',
      'SQL',
      'React.js',
      'Node.js',
      'Express.js',
      'REST APIs',
      'JWT Authentication',
      'MySQL',
      'Database Design',
      'Git',
      'GitHub',
    ],
    highlights: [
      'Developed a secure full-stack expense tracker with JWT authentication and email-based OTP password recovery.',
      'Implemented full CRUD for expenses with category, amount, and date tracking powered by REST APIs and MySQL.',
    ],
    architecture: [
      {
        label: 'Authentication',
        detail: 'Stateless JWT session protection with email-based OTP password recovery.',
      },
      {
        label: 'Persistence',
        detail: 'Relational MySQL storage organized around category, amount, and date records.',
      },
      {
        label: 'REST API',
        detail: 'Clean Express CRUD routes connecting React views to validated MySQL queries.',
      },
    ],
    metrics: [
      { label: 'Operations', value: 'Full CRUD' },
      { label: 'Recovery', value: 'Email OTP' },
      { label: 'Database', value: 'MySQL' },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'real-tech-systems',
    role: 'Junior Software Developer',
    company: 'Real Tech Systems',
    period: 'September 2026 — Present',
    type: 'Full-Time',
    stack: ['React', 'TypeScript', 'Node.js', 'Prisma ORM'],
    highlights: [
      'Developing and maintaining full stack web features across multiple internal projects using React, TypeScript, Node.js, and Prisma ORM.',
      'Delivering end-to-end features spanning database schema design, backend APIs, and responsive React interfaces.',
    ],
  },
  {
    id: 'st-software-solutions',
    role: 'Web Developer Intern',
    company: 'ST Software Solutions',
    period: 'June 2025 — July 2025',
    type: 'Internship',
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    highlights: [
      'Built and deployed full stack web features for live client projects using the MERN stack, resolving bugs flagged during code reviews.',
      'Partnered with designers and cross-functional teams to improve UI/UX consistency, owning assigned modules from start to finish.',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    items: ['React.js', 'Redux', 'HTML5', 'CSS3', 'Responsive Web Design'],
  },
  {
    id: 'backend',
    title: 'Backend',
    items: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'Prisma ORM',
      'Swagger/OpenAPI',
      'JWT Authentication',
      'bcrypt',
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Database Design', 'Query Optimization'],
  },
  {
    id: 'tools-devops',
    title: 'Tools & DevOps',
    items: ['Docker', 'Render', 'Railway', 'Git', 'GitHub', 'Postman'],
  },
  {
    id: 'core-cs',
    title: 'Core CS',
    items: ['Data Structures & Algorithms', 'OOP', 'System Design Basics', 'Agile'],
  },
];

export const EDUCATION = {
  degree: 'B.Tech, Computer Science and Business Systems',
  institution: 'PSNA College of Engineering and Technology, Dindigul',
  period: '2022 — 2026',
  cgpa: '8.02 / 10',
} as const;

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Java Programming Certification',
    issuer: 'Udemy',
  },
  {
    title: 'Java and SQL Certification',
    issuer: 'CodeChef',
  },
];

export function getProjectMatchesForSkill(skill: string): ProjectId[] {
  return PROJECTS.filter((project) => project.linkedSkills.includes(skill)).map(
    (project) => project.id,
  );
}
