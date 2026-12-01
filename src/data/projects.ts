import type { RoleLensId } from './portfolio';

export type ProjectCategory =
  | 'Full Stack'
  | 'AI/ML'
  | 'Data Science'
  | 'Data Analytics'
  | 'Data Engineering';

export interface ArchitectureLayer {
  layer: string;
  components: string[];
  responsibility: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  categories: ProjectCategory[];
  lenses: RoleLensId[];
  technologies: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  visualKind: 'healthcare' | 'ai-agent' | 'taxi-analytics';
  summary: string;
  highlights: string[];
  details: {
    problem: string;
    objective: string;
    architectureSummary: string;
    architectureLayers: ArchitectureLayer[];
    implementation: string[];
    challenges: string[];
    outcomes: string[];
    editableNote: string;
  };
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'healthcare-appointment-management-system',
    title: 'Healthcare Appointment Management System',
    shortTitle: 'Healthcare Platform',
    subtitle: 'Full-Stack Role-Based Clinical Scheduling & REST Platform',
    categories: ['Full Stack'],
    lenses: ['all', 'fullstack', 'backend'],
    technologies: ['Java', 'Spring Boot', 'Spring Security', 'React.js', 'MySQL', 'Docker'],
    githubUrl: 'https://github.com/NokeshK',
    visualKind: 'healthcare',
    summary:
      'A full-stack healthcare appointment management platform built with Java, Spring Boot, React.js, MySQL, and Docker featuring JWT authentication, role-based access control, and dedicated admin and patient dashboards.',
    highlights: [
      'Full-stack healthcare appointment platform',
      'JWT authentication and role-based authorization',
      'Admin and patient dashboards',
      'Appointment booking, rescheduling, and cancellation',
      'REST API development',
      'Database optimization and structured architecture',
    ],
    details: {
      problem:
        'Healthcare scheduling workflows often rely on fragmented manual coordination, leading to double-bookings, unclear appointment status tracking, and weak separation between patient self-service and administrative oversight.',
      objective:
        'Build a secure, structured, full-stack healthcare appointment platform with clean REST API boundaries, role-based authorization, reliable relational storage, and a responsive user interface for both patients and administrators.',
      architectureSummary:
        'Layered client-server architecture separating the React.js SPA presentation layer, Spring Boot REST controllers and security filters, Spring Data JPA service/repository layers, and a containerized MySQL relational database.',
      architectureLayers: [
        {
          layer: 'Client Interface',
          components: ['React.js', 'Protected Routes', 'Admin & Patient Dashboards'],
          responsibility: 'Handles authenticated views, appointment booking flows, rescheduling, and cancellation actions.',
        },
        {
          layer: 'API & Security Layer',
          components: ['Spring Boot', 'Spring Security', 'JWT Filter Chain', 'REST Controllers'],
          responsibility: 'Validates JWT tokens, enforces role-based permissions, and routes RESTful HTTP requests.',
        },
        {
          layer: 'Persistence & Deployment',
          components: ['MySQL', 'Indexed Schema', 'Docker'],
          responsibility: 'Stores users, roles, and appointment states cleanly with reproducible containerized packaging.',
        },
      ],
      implementation: [
        'Designed RESTful endpoints in Spring Boot for authentication, patient booking, rescheduling, cancellation, and admin management.',
        'Configured Spring Security with stateless JWT authentication and role-based authorization separating patient and admin privileges.',
        'Built responsive React.js views tailored to patient scheduling workflows and administrative oversight.',
        'Structured MySQL tables and queries for reliable appointment state management and clean data integrity.',
        'Containerized application components with Docker for consistent local and deployment environments.',
      ],
      challenges: [
        'Coordinating stateless JWT validation across protected frontend routes and role-restricted backend endpoints.',
        'Maintaining consistent appointment slot states during concurrent booking, rescheduling, and cancellation transitions.',
        'Structuring the MySQL schema and query patterns to keep schedule lookups clean and maintainable.',
      ],
      outcomes: [
        'Delivered an end-to-end full-stack application demonstrating secure authentication, clean REST design, and relational persistence.',
        'Established dedicated workflows for both patients and administrators within a modular, Docker-ready codebase.',
      ],
      editableNote:
        'You can update the direct repository URL and add live deployment links or screenshots in src/data/projects.ts.',
    },
  },
  {
    slug: 'ai-research-agent-system',
    title: 'AI Research Agent System',
    shortTitle: 'AI Research Agent',
    subtitle: 'Multi-Agent Parallel Research & Automated Synthesis Pipeline',
    categories: ['AI/ML'],
    lenses: ['all', 'ai-ml'],
    technologies: ['Python', 'LangGraph', 'OpenAI APIs', 'n8n'],
    githubUrl: 'https://github.com/NokeshK',
    visualKind: 'ai-agent',
    summary:
      'A multi-agent AI research automation system orchestrated with LangGraph, OpenAI APIs, Python, and n8n to run parallel research workflows, query external APIs, and produce structured outputs.',
    highlights: [
      'Multi-agent AI research automation',
      'Parallel research workflows',
      'Integration with external APIs',
      'Structured research outputs',
      'Reduced manual research and information retrieval effort',
    ],
    details: {
      problem:
        'Gathering, cross-referencing, and structuring technical or domain information across multiple external sources manually is time-consuming and prone to inconsistent formatting.',
      objective:
        'Design an autonomous multi-agent workflow capable of decomposing a research topic into parallel sub-tasks, querying external APIs, and synthesizing clean, structured research deliverables.',
      architectureSummary:
        'Directed state-graph orchestration powered by LangGraph and OpenAI APIs, combined with n8n workflow triggers and external API connectors that converge parallel agent findings into a unified structured report.',
      architectureLayers: [
        {
          layer: 'Orchestration Graph',
          components: ['LangGraph', 'State Management', 'Task Decomposition'],
          responsibility: 'Coordinates planner, parallel researcher nodes, and synthesis steps across shared graph state.',
        },
        {
          layer: 'LLM & Tool Execution',
          components: ['Python', 'OpenAI APIs', 'External API Connectors'],
          responsibility: 'Executes parallel information retrieval, reasoning, and schema-guided output formatting.',
        },
        {
          layer: 'Workflow Automation',
          components: ['n8n', 'Structured JSON/Markdown Output'],
          responsibility: 'Automates trigger pipelines, external integrations, and downstream delivery of synthesized reports.',
        },
      ],
      implementation: [
        'Modeled multi-agent state transitions in LangGraph so specialized sub-agents execute research branches in parallel.',
        'Integrated OpenAI APIs with structured prompting to enforce consistent, readable output schemas.',
        'Connected external APIs and n8n automation workflows to gather live source data and route final research outputs.',
      ],
      challenges: [
        'Designing deterministic LangGraph state schemas so parallel agent branches merge cleanly without losing context.',
        'Handling varied external API responses and normalizing raw retrieved snippets for reliable LLM synthesis.',
      ],
      outcomes: [
        'Automated repetitive multi-source lookup and formatting into a repeatable multi-agent workflow.',
        'Reduced manual research and information retrieval effort through parallel execution and structured output generation.',
      ],
      editableNote:
        'Update repository URL or add benchmark notes/diagrams in src/data/projects.ts as the project evolves.',
    },
  },
  {
    slug: 'taxi-data-analytics-and-prediction-engine',
    title: 'Taxi Data Analytics and Prediction Engine',
    shortTitle: 'Taxi Analytics Engine',
    subtitle: 'End-to-End Real-World Dataset Processing, Analytics & Predictive Modeling',
    categories: ['Data Science', 'Data Analytics', 'Data Engineering'],
    lenses: ['all', 'data', 'ai-ml'],
    technologies: ['Python', 'Pandas', 'NumPy', 'SQL', 'Data Visualization', 'Predictive Modeling'],
    githubUrl: 'https://github.com/NokeshK',
    visualKind: 'taxi-analytics',
    summary:
      'A data engineering, analytics, and predictive modeling engine built around real-world taxi datasets—combining data transformation, exploratory analysis, interactive insights, and predictive modeling.',
    highlights: [
      'Data engineering and analytics',
      'Real-world taxi dataset processing',
      'Data transformation and analysis',
      'Predictive modeling',
      'Interactive insights and visualizations',
    ],
    details: {
      problem:
        'Raw real-world mobility and taxi trip datasets contain noisy records, missing attributes, and complex temporal-spatial patterns that must be systematically transformed before reliable analysis or prediction is possible.',
      objective:
        'Create an integrated data engineering and analytics pipeline that ingests, cleans, transforms, and analyzes real-world taxi datasets to power predictive modeling and clear interactive visualizations.',
      architectureSummary:
        'Multi-stage data pipeline moving from raw trip dataset ingestion and SQL/Pandas cleansing into feature transformation, exploratory analytics, predictive model training/evaluation, and visual insight delivery.',
      architectureLayers: [
        {
          layer: 'Data Engineering & Transformation',
          components: ['Python', 'Pandas', 'NumPy', 'SQL'],
          responsibility: 'Ingests raw taxi records, handles anomalies/nulls, and engineers clean analytical features.',
        },
        {
          layer: 'Analytics & Modeling',
          components: ['Exploratory Data Analysis', 'Statistical Analysis', 'Predictive Modeling'],
          responsibility: 'Extracts temporal/trip trends and trains predictive models evaluated on structured splits.',
        },
        {
          layer: 'Visualization & Insights',
          components: ['Interactive Visualizations', 'Analytical Summaries'],
          responsibility: 'Surfaces actionable patterns across trip metrics and model predictions.',
        },
      ],
      implementation: [
        'Built structured preprocessing and transformation scripts using Python, Pandas, NumPy, and SQL to clean real-world taxi records.',
        'Performed exploratory data analysis across trip patterns, distributions, and engineered features.',
        'Trained and evaluated predictive models on the transformed dataset to forecast target trip metrics.',
        'Created interactive insights and visualizations to communicate dataset trends and model behavior clearly.',
      ],
      challenges: [
        'Identifying and handling outliers, missing values, and inconsistent records typical of real-world taxi datasets.',
        'Aligning data engineering transformations so feature generation remains consistent between exploratory analysis and predictive modeling.',
      ],
      outcomes: [
        'Delivered a cohesive workflow bridging data engineering, exploratory analytics, visualization, and predictive modeling.',
        'Demonstrated practical capability in transforming raw datasets into structured analytical insights.',
      ],
      editableNote:
        'Title and repository link can be customized in src/data/projects.ts to match your exact repository name.',
    },
  },
];

export const PROJECT_FILTERS: Array<'All' | ProjectCategory> = [
  'All',
  'Full Stack',
  'AI/ML',
  'Data Science',
  'Data Analytics',
  'Data Engineering',
];
