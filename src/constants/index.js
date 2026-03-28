import {
  frontend,
  backend,
  ux,
  prototyping,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  git,
  figma,
  python,
  WeGo,
  Sinfoto,
  qamaq,
} from '../assets';

export const navLinks = [
  {
    id: 'about',
    title: 'About',
  },
  {
    id: 'work',
    title: 'Experience',
  },
];

const services = [
  {
    title: 'LLM Engineer',
    icon: prototyping,
  },
  {
    title: 'Backend Developer',
    icon: backend,
  },
  {
    title: 'Frontend Developer',
    icon: frontend,
  },
];

const technologies = [
  {
    name: 'Python',
    icon: python,
  },
  {
    name: 'JavaScript',
    icon: javascript,
  },
  {
    name: 'TypeScript',
    icon: typescript,
  },
  {
    name: 'React JS',
    icon: reactjs,
  },
  {
    name: 'Node JS',
    icon: nodejs,
  },
  {
    name: 'HTML 5',
    icon: html,
  },
  {
    name: 'CSS 3',
    icon: css,
  },
  {
    name: 'Tailwind CSS',
    icon: tailwind,
  },
  {
    name: 'Git',
    icon: git,
  },
  {
    name: 'Redux',
    icon: redux,
  },
  {
    name: 'Figma',
    icon: figma,
  },
];

const experiences = [
  {
    title: 'LLM Engineer',
    company_name: 'Qamaq Inc',
    icon: qamaq,
    iconBg: '#4a3490',
    date: 'Nov 2025 - Present',
    points: [
      'Optimized AI agent context management, preventing quality degradation (context rot) and implementing progressive disclosure to reduce token consumption by 95%.',
      'Advanced RAG implementation: hybrid search (keyword + semantic), reranking by real relevance, and hierarchical parent/child chunking to maximize response accuracy.',
      'Designed multi-agent workflows with isolated contexts using ReAct, Plan-and-Execute patterns, orchestrated with LangGraph.',
      'Built Agent Studio — internal tool for A/B prompt testing lab, RAG search optimizer, quality evaluation dashboard, post-output guardrails, model router, and per-activity parameter tuning.',
      'Layered post-output guardrails: regex format checks → JSON schema validation → semantic hallucination detection, freeing context space by removing rules from prompts.',
      'Implemented model routing: lightweight models for simple tasks, premium models for complex ones, significantly reducing costs.',
      'Continuous agent evaluation: response quality metrics, hallucination rate, context utilization, and comparative A/B prompt testing.',
      'MCP tool curation — selecting and maintaining minimal toolsets per agent, removing unnecessary tools that confuse models and waste tokens.',
      'Automated document processing: text extraction (PDF, Word, Excel) and OCR, indexing into vector database for RAG.',
      'Multiple backend services in Python (FastAPI): main API, file processing, async tasks (Celery), and cloud provider sync.',
      'Data models in DynamoDB for 40+ entities. AWS integration: Lambda, SQS, S3, ECS Fargate, Redis, CloudWatch.',
      'Frontend with Next.js, React and TypeScript. Infrastructure as code with CloudFormation and CI/CD with Bitbucket Pipelines.',
    ],
  },
  {
    title: 'Full Stack Developer',
    company_name: 'Btsys',
    icon: Sinfoto,
    iconBg: '#4a3490',
    date: 'Sep 2024 - Jul 2025',
    points: [
      'Developed and improved two web applications for a notary in Ecuador using PHP, JavaScript, HTML, CSS and OOP with PDO.',
      'Migrated legacy PHP codebase to PDO, improving security, maintainability and scalability of the system.',
      'Built a second web app from scratch connected to a mobile app, enabling clients to perform online procedures and receive real-time notifications.',
      'Managed MariaDB database with SQLyog, optimizing queries and data administration.',
      'Applied best practices to ensure efficient, secure and scalable systems, significantly improving user experience and notary operations.',
    ],
  },
  {
    title: 'Front-End Developer Jr',
    company_name: 'WeGo',
    icon: WeGo,
    iconBg: '#4a3490',
    date: 'Jan 2020 - Dec 2020',
    points: [
      'Developed web application for urban transport startup using ReactJS, React Hooks and RxJS.',
      'Implemented REST APIs, Promises and RxJS, ensuring seamless frontend-backend communication.',
      'Applied Atomic Design, Clean Code and Domain-Driven Design (DDD) for modular, maintainable and scalable code.',
      'Added new features to the platform and improved its performance.',
      'Used GitHub for version control and collaborative development.',
    ],
  },
];

export { services, technologies, experiences };
