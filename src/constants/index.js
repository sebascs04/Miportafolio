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
      'Optimized AI agent context: prevented quality degradation from instruction overload (context rot) and implemented on-demand loading (progressive disclosure), reducing token consumption by 95%.',
      'Advanced RAG: hybrid search (keyword + semantic), reranking by real relevance and hierarchical parent/child chunking to maximize response accuracy.',
      'Automated document processing: text extraction (PDF, Word, Excel) and OCR, indexing the content into a vector database so agents can search and answer over it.',
      'Multi-agent architecture with an isolated context per agent, using ReAct and Plan-and-Execute patterns, orchestrated with LangGraph.',
      'MCP tool curation: selected and maintained the minimal toolset per agent, removing tools that confuse the model and waste tokens.',
      'Built Agent Studio, an internal tool to measure and optimize AI agents: A/B prompt testing with metrics, continuous evaluation (response quality, hallucination rate, context usage), layered post-output guardrails (regex, JSON schema and semantic checks) and a Model Router that assigns a lightweight or premium model based on task complexity.',
      'Continuous learning in LLM fine-tuning as part of my growth in the role.',
      'Backend services in Python (FastAPI, Celery) and DynamoDB data models for 40+ entities, integrated with AWS (Lambda, SQS, S3, ECS Fargate, Redis, CloudWatch).',
      'Frontend with Next.js, React and TypeScript. Infrastructure as code with CloudFormation and CI/CD with Bitbucket Pipelines.',
      'AI-assisted development (Claude) across the whole development cycle, with critical review, manual validation and my own technical judgment.',
    ],
  },
  {
    title: 'Full Stack Developer',
    company_name: 'Btsys',
    icon: Sinfoto,
    iconBg: '#4a3490',
    date: 'Sep 2024 - Jul 2025',
    points: [
      'Designed and built from scratch the new version of a legacy web application for a notary in Ecuador (PHP with PDO, JavaScript), migrating the previous system, optimizing the MariaDB database and reducing vulnerabilities.',
    ],
  },
];

const hackathons = [
  {
    title: 'Ignis',
    company_name: 'NASA Space Apps Challenge · Flame in Freefall',
    date: '2026',
    result: 'Team lead',
    featured: true,
    summary:
      'Agentic assistant that answers questions about 24 NASA microgravity combustion studies, citing its sources, and takes actions on the page itself.',
    tags: ['Gemini', 'LangGraph', 'Weaviate', 'MCP', 'Google Cloud'],
    points: [
      'Led the team and directed the product and architecture of Ignis.',
      'Designed and implemented the agentic system end to end, with AI-assisted development.',
      'Agent with function calling on Gemini (Vertex AI) and guided flows with LangGraph.',
      'Hybrid RAG in Weaviate over 23,810 passages.',
      'Public MCP server with 14 tools, schema-validated outputs and 70 automated tests.',
      'Deployed and operated on Google Cloud (Cloud Run, Compute Engine with Docker).',
    ],
  },
  {
    title: 'Trato',
    company_name: 'PayPal AI Hackathon',
    date: '2026',
    result: 'Team lead',
    featured: true,
    summary:
      'AI agents turn client conversations into agreements and addenda with verbatim citations to the documents, and manage payments, refunds and disputes with PayPal.',
    tags: ['LangGraph', 'Gemini', 'Weaviate', 'Neo4j', 'PayPal'],
    points: [
      'Led the team and built the backend and the AI layer of Trato, with AI-assisted development.',
      '8 agentic workflows in LangGraph on Gemini, with schema-validated outputs.',
      'Multi-tenant hybrid RAG in Weaviate and a project graph in Neo4j.',
      'End-to-end PayPal integration: Orders, Invoicing with Agent Toolkit, Refunds, Disputes and signed webhooks.',
      'Reduced per-PDF verification from about 2 minutes to 18 seconds.',
      'Integrated and optimized the live meeting assistant built by a teammate.',
      'Deployed on Google Cloud.',
    ],
  },
  {
    title: 'exoScope',
    company_name: 'NASA Space Apps Challenge',
    date: '2025',
    result: 'Lima winner · Global nominee',
    summary:
      'Web platform that classifies exoplanets with AI using data from the Kepler, K2 and TESS missions.',
    points: [
      'Challenge: A World Away: Hunting for Exoplanets with AI.',
      'Built the frontend and the backend of exoScope, a web platform that classifies exoplanets with AI using data from the Kepler, K2 and TESS missions.',
      'Winner of the Lima region and nominated globally.',
    ],
  },
  {
    title: 'WattSafe',
    company_name: 'ULatinHack',
    date: '2025',
    result: '2nd place',
    summary:
      'Real-time energy monitoring with smart plugs to anticipate consumption and reduce CO₂ emissions, integrated with the SAP ecosystem.',
    points: [
      'Part of the team that built WattSafe, a project to improve energy consumption efficiency.',
      'Used smart plugs for real-time monitoring, to anticipate consumption and help reduce CO₂ emissions.',
      'Worked on the integration with the SAP ecosystem.',
      '2nd place at the event.',
    ],
  },
  {
    title: 'Datafest',
    company_name: 'Universidad ESAN & BCP · Best Channel to Contact',
    date: '2025',
    result: 'Participant',
    summary:
      '24-hour data competition solving a real business challenge from the banking sector with predictive modeling and data analysis.',
    points: [
      'Challenge: Best Channel to Contact.',
      '24-hour competition organized by Universidad ESAN and BCP, analyzing large volumes of data to solve a real business challenge from the banking sector.',
      'Handled data cleaning and exploratory data analysis (EDA) for the team: identified which variables influenced the outcome and evaluated results with a confusion matrix.',
    ],
  },
  {
    title: 'Pacífico Seguros',
    company_name: 'Hackathon',
    date: '2023',
    result: 'Top 8',
    summary:
      'Developer in a hackathon organized by Pacífico Seguros. My team placed among the top 8 groups, standing out for innovation and presentation.',
    points: [
      'Took part as a developer in a hackathon organized by Pacífico Seguros.',
      'My team placed among the top 8 groups, standing out for the innovation and presentation of our solution.',
    ],
  },
];

export { services, technologies, experiences, hackathons };
