export type RoleLensId = 'all' | 'fullstack' | 'ai-ml' | 'data' | 'backend';

export interface RoleLens {
  id: RoleLensId;
  label: string;
  shortLabel: string;
  description: string;
  recommendedResumeId: string;
}

export const PERSONAL_INFO = {
  name: 'Nokesh Kothagundla',
  initials: 'NK',
  status: 'Computer Science Engineering Student | Software Developer | AI & Data Enthusiast',
  availability: 'Available for 2026/2027 Internships & Full-Time Engineering Roles',
  headline: 'Building Intelligent Software. Engineering Real-World Solutions.',
  greeting: "Hi, I'm Nokesh Kothagundla",
  supportingDescription:
    "I'm a Computer Science Engineering student passionate about building scalable software applications, intelligent AI systems, and data-driven solutions. I enjoy transforming complex problems into practical, reliable, and impactful technology.",
  location: 'Vijayawada, Andhra Pradesh, India',
  email: 'kothagundlanokesh@gmail.com',
  github: 'https://github.com/NokeshK',
  linkedin: 'https://linkedin.com/in/nokesh-kothagundla-21323932b',
  educationSummary: 'B.Tech CSE · KL University · 2027 · 9.57/10 CGPA',
  aboutParagraphs: [
    'I am a Computer Science and Engineering undergraduate at KL University (Class of 2027, 9.57/10 CGPA) with a strong foundation in software engineering principles, algorithms, database management systems, and object-oriented design.',
    'My work spans the full modern engineering lifecycle—from building secure full-stack platforms with Java, Spring Boot, React.js, MySQL, and Docker to orchestrating multi-agent Generative AI workflows with LangGraph and OpenAI APIs, and extracting predictive insights from real-world datasets using Python.',
    'Through my Machine Learning Internship at Infosys Limited (Infosys Springboard Internship 6.0), industry certifications from AWS, MongoDB, IIT Kharagpur (NPTEL), and GitHub, and continuous hands-on project building, I focus on writing maintainable code, learning emerging technologies rapidly, and delivering dependable real-world software.',
  ],
};

export const ROLE_LENSES: RoleLens[] = [
  {
    id: 'all',
    label: 'All Engineering',
    shortLabel: 'All',
    description: 'Complete cross-disciplinary profile across Software, Full Stack, AI/ML, and Data.',
    recommendedResumeId: 'general',
  },
  {
    id: 'fullstack',
    label: 'Full Stack & Java',
    shortLabel: 'Full Stack',
    description: 'Highlights React.js, Java, Spring Boot, REST APIs, Spring Security, and Docker.',
    recommendedResumeId: 'fullstack',
  },
  {
    id: 'backend',
    label: 'Backend & Systems',
    shortLabel: 'Backend',
    description: 'Highlights Java, Spring Boot, JWT/RBAC, MySQL, MongoDB, DBMS, and APIs.',
    recommendedResumeId: 'backend',
  },
  {
    id: 'ai-ml',
    label: 'AI / ML & GenAI',
    shortLabel: 'AI / ML',
    description: 'Highlights LangGraph, AI Agents, LLMs, OpenAI APIs, and Infosys ML Internship.',
    recommendedResumeId: 'ai-ml',
  },
  {
    id: 'data',
    label: 'Data Science & Eng',
    shortLabel: 'Data',
    description: 'Highlights Python, Pandas, NumPy, SQL, ETL Pipelines, EDA, and Predictive Modeling.',
    recommendedResumeId: 'data-engineer',
  },
];

export type ProficiencyTier = 'Core' | 'Project-Proven' | 'Applied';

export interface SkillItem {
  name: string;
  tier: ProficiencyTier;
  lenses: RoleLensId[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'sky' | 'indigo' | 'emerald' | 'amber' | 'violet' | 'cyan' | 'slate';
  lenses: RoleLensId[];
  skills: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Foundational languages across systems, backend, AI, and querying',
    accent: 'sky',
    lenses: ['all', 'fullstack', 'backend', 'ai-ml', 'data'],
    skills: [
      { name: 'Java', tier: 'Core', lenses: ['fullstack', 'backend'] },
      { name: 'Python', tier: 'Core', lenses: ['ai-ml', 'data', 'backend'] },
      { name: 'C++', tier: 'Applied', lenses: ['backend'] },
      { name: 'SQL', tier: 'Core', lenses: ['backend', 'data', 'fullstack'] },
      { name: 'JavaScript', tier: 'Project-Proven', lenses: ['fullstack'] },
    ],
  },
  {
    id: 'fullstack',
    title: 'Full Stack Development',
    subtitle: 'End-to-end web interfaces and robust RESTful service layers',
    accent: 'indigo',
    lenses: ['all', 'fullstack', 'backend'],
    skills: [
      { name: 'React.js', tier: 'Project-Proven', lenses: ['fullstack'] },
      { name: 'Spring Boot', tier: 'Project-Proven', lenses: ['fullstack', 'backend'] },
      { name: 'REST APIs', tier: 'Core', lenses: ['fullstack', 'backend'] },
      { name: 'HTML', tier: 'Core', lenses: ['fullstack'] },
      { name: 'CSS', tier: 'Core', lenses: ['fullstack'] },
    ],
  },
  {
    id: 'backend-db',
    title: 'Backend and Databases',
    subtitle: 'Authentication, relational/NoSQL persistence, and structured schemas',
    accent: 'cyan',
    lenses: ['all', 'fullstack', 'backend', 'data'],
    skills: [
      { name: 'Spring Security', tier: 'Project-Proven', lenses: ['fullstack', 'backend'] },
      { name: 'MySQL', tier: 'Project-Proven', lenses: ['fullstack', 'backend', 'data'] },
      { name: 'MongoDB', tier: 'Applied', lenses: ['fullstack', 'backend', 'data'] },
      { name: 'DBMS', tier: 'Core', lenses: ['backend', 'data'] },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI and Machine Learning',
    subtitle: 'Multi-agent orchestration, LLM systems, and applied ML models',
    accent: 'violet',
    lenses: ['all', 'ai-ml'],
    skills: [
      { name: 'Machine Learning', tier: 'Project-Proven', lenses: ['ai-ml', 'data'] },
      { name: 'Generative AI', tier: 'Project-Proven', lenses: ['ai-ml'] },
      { name: 'LLMs', tier: 'Project-Proven', lenses: ['ai-ml'] },
      { name: 'Prompt Engineering', tier: 'Applied', lenses: ['ai-ml'] },
      { name: 'AI Agents', tier: 'Project-Proven', lenses: ['ai-ml'] },
      { name: 'LangGraph', tier: 'Project-Proven', lenses: ['ai-ml'] },
      { name: 'OpenAI APIs', tier: 'Project-Proven', lenses: ['ai-ml'] },
    ],
  },
  {
    id: 'data-science',
    title: 'Data Science and Analytics',
    subtitle: 'Statistical reasoning, exploratory analysis, and predictive workflows',
    accent: 'emerald',
    lenses: ['all', 'ai-ml', 'data'],
    skills: [
      { name: 'Python', tier: 'Core', lenses: ['ai-ml', 'data'] },
      { name: 'Pandas', tier: 'Project-Proven', lenses: ['ai-ml', 'data'] },
      { name: 'NumPy', tier: 'Project-Proven', lenses: ['ai-ml', 'data'] },
      { name: 'Data Cleaning', tier: 'Project-Proven', lenses: ['data', 'ai-ml'] },
      { name: 'Exploratory Data Analysis', tier: 'Project-Proven', lenses: ['data', 'ai-ml'] },
      { name: 'Data Visualization', tier: 'Project-Proven', lenses: ['data'] },
      { name: 'Statistical Analysis', tier: 'Applied', lenses: ['data'] },
      { name: 'Predictive Modeling', tier: 'Project-Proven', lenses: ['data', 'ai-ml'] },
    ],
  },
  {
    id: 'data-eng',
    title: 'Data Engineering',
    subtitle: 'Transforming raw datasets into clean, query-ready analytical flows',
    accent: 'amber',
    lenses: ['all', 'data', 'backend'],
    skills: [
      { name: 'SQL', tier: 'Core', lenses: ['data', 'backend'] },
      { name: 'Data Processing', tier: 'Project-Proven', lenses: ['data'] },
      { name: 'ETL Fundamentals', tier: 'Applied', lenses: ['data'] },
      { name: 'Data Pipelines', tier: 'Applied', lenses: ['data'] },
      { name: 'Data Integration', tier: 'Applied', lenses: ['data', 'backend'] },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    subtitle: 'Version control, containerization, API testing, and cloud notebooks',
    accent: 'slate',
    lenses: ['all', 'fullstack', 'backend', 'ai-ml', 'data'],
    skills: [
      { name: 'Git', tier: 'Core', lenses: ['fullstack', 'backend', 'ai-ml', 'data'] },
      { name: 'GitHub', tier: 'Core', lenses: ['fullstack', 'backend', 'ai-ml', 'data'] },
      { name: 'Docker', tier: 'Project-Proven', lenses: ['fullstack', 'backend', 'data'] },
      { name: 'Postman', tier: 'Project-Proven', lenses: ['fullstack', 'backend'] },
      { name: 'Google Colab', tier: 'Project-Proven', lenses: ['ai-ml', 'data'] },
    ],
  },
];

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  program: string;
  duration: string;
  type: string;
  environment: string[];
  highlights: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'infosys-ml-intern',
    company: 'Infosys Limited',
    role: 'Machine Learning Intern',
    program: 'Infosys Springboard Internship 6.0',
    duration: 'September 2025 – December 2025',
    type: 'Industry Internship',
    environment: ['Python', 'Google Colab', 'Data Cleaning', 'EDA', 'Machine Learning', 'Model Evaluation'],
    highlights: [
      'Worked with Python and Google Colab for structured experimentation and reproducible ML workflows.',
      'Performed end-to-end data cleaning and preprocessing to prepare raw datasets for modeling.',
      'Conducted exploratory data analysis (EDA) to uncover patterns, distributions, and feature relationships.',
      'Implemented machine learning models tailored to predictive problem statements.',
      'Worked on predictive analytics and systematic model evaluation to validate performance.',
    ],
  },
];

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  location: string;
  highlights: string[];
}

export const EDUCATION: EducationItem[] = [
  {
    id: 'kl-university',
    institution: 'KL University',
    degree: 'B.Tech – Computer Science and Engineering',
    period: '2023 – 2027',
    scoreLabel: 'CGPA',
    scoreValue: '9.57 / 10',
    location: 'Andhra Pradesh, India',
    highlights: [
      'Core focus across Data Structures & Algorithms, DBMS, Software Engineering, AI/ML, and Full Stack Systems.',
      'Consistent top-tier academic performance while building multi-domain production and AI projects.',
    ],
  },
  {
    id: 'bhavishya-jr-college',
    institution: 'Bhavishya Junior College',
    degree: 'Intermediate – MPC (Mathematics, Physics, Chemistry)',
    period: '2021 – 2023',
    scoreLabel: 'Percentage',
    scoreValue: '98%',
    location: 'Andhra Pradesh, India',
    highlights: [
      'Strong analytical and mathematical foundation supporting algorithmic problem-solving and statistical modeling.',
    ],
  },
];

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: 'Cloud' | 'Database' | 'Programming' | 'DevOps' | 'Program' | 'Communication';
  badgeCode: string;
  issuedMeta: string;
  credentialId?: string;
  summary: string;
  credentialUrl: string;
  credentialLabel: string;
  documentUrl: string;
  documentFilename: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'aws-ccp',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    category: 'Cloud',
    badgeCode: 'AWS-CCP',
    issuedMeta: 'Issued Sep 9, 2025 · Expires Sep 9, 2028',
    credentialId: 'Validation: 99f7fbc93dbc4bd0856e3d71274a953c',
    summary: 'Validated foundational understanding of AWS cloud architecture, core services, security, and pricing models.',
    credentialUrl: 'https://aws.amazon.com/verification',
    credentialLabel: 'Verify at AWS',
    documentUrl: '/documents/AWS_Certified_Cloud_Practitioner.pdf',
    documentFilename: 'AWS_Certified_Cloud_Practitioner.pdf',
  },
  {
    id: 'mongodb-dev',
    title: 'MongoDB Certified Associate Developer',
    issuer: 'MongoDB, Inc.',
    category: 'Database',
    badgeCode: 'MDB-DEV',
    issuedMeta: 'Issued Jun 14, 2025 · No Expiration',
    credentialId: 'License # MDBe52a22p34w',
    summary: 'Demonstrated competence in document data modeling, aggregation pipelines, indexing, and MongoDB CRUD operations.',
    credentialUrl: '',
    credentialLabel: 'License # MDBe52a22p34w',
    documentUrl: '/documents/MongoDB_Certified_Associate_Developer.jpg',
    documentFilename: 'MongoDB_Certified_Associate_Developer.jpg',
  },
  {
    id: 'nptel-java',
    title: 'Programming in Java',
    issuer: 'NPTEL · IIT Kharagpur (MoE, Govt. of India)',
    category: 'Programming',
    badgeCode: 'IIT-KGP',
    issuedMeta: 'Jan–Apr 2024 · 12-Week Course',
    credentialId: 'Roll No: NPTEL24CS43S169900662',
    summary: 'Completed 12-week IIT Kharagpur coursework in Java OOP, collections, concurrency, and exception handling (24.35/25 online assignments).',
    credentialUrl: '',
    credentialLabel: 'Roll: NPTEL24CS43S169900662',
    documentUrl: '/documents/NPTEL_Programming_in_Java.jpg',
    documentFilename: 'NPTEL_Programming_in_Java.jpg',
  },
  {
    id: 'github-foundations',
    title: 'GitHub Foundations',
    issuer: 'GitHub',
    category: 'DevOps',
    badgeCode: 'GH-FND',
    issuedMeta: 'Issued May 27, 2025 · Expires May 27, 2028',
    credentialId: 'Credly Verified Badge',
    summary: 'Certified proficiency in Git workflows, branching strategies, pull requests, collaboration, and repository management.',
    credentialUrl: 'https://www.credly.com/go/oKXxOJ2d',
    credentialLabel: 'Verify on Credly',
    documentUrl: '/documents/GitHub_Foundations_Certificate.pdf',
    documentFilename: 'GitHub_Foundations_Certificate.pdf',
  },
  {
    id: 'pwc-launchpad-cert',
    title: 'PwC Advisory Launchpad Program',
    issuer: 'PwC AC India',
    category: 'Program',
    badgeCode: 'PWC-ADV',
    issuedMeta: 'Completed Aug 7, 2026',
    credentialId: 'Certificate of Participation',
    summary: 'Completed the PwC Advisory Launchpad Program covering enterprise technology practices and structured problem-solving.',
    credentialUrl: '',
    credentialLabel: 'Certificate Attached',
    documentUrl: '/documents/PwC_Advisory_Launchpad_Certificate.jpg',
    documentFilename: 'PwC_Advisory_Launchpad_Certificate.jpg',
  },
  {
    id: 'cambridge-linguaskill',
    title: 'Linguaskill General — Cambridge English',
    issuer: 'Cambridge University Press & Assessment',
    category: 'Communication',
    badgeCode: 'CEFR-B1/B2',
    issuedMeta: 'Test Date: May 20, 2024',
    credentialId: 'Ref: IA143C2-C-1F-118-120-094',
    summary: 'Cambridge English assessment across Speaking (164 · CEFR B2), Writing (145 · B1), Reading (133), and Listening (131) with Average Score 143.',
    credentialUrl: 'https://results.linguaskill.com',
    credentialLabel: 'Verify at Linguaskill',
    documentUrl: '/documents/Cambridge_Linguaskill_Test_Report.pdf',
    documentFilename: 'Cambridge_Linguaskill_Test_Report.pdf',
  },
];

export interface AchievementItem {
  id: string;
  group: 'Programs' | 'Academic' | 'Coding' | 'Technical Activities';
  title: string;
  organization: string;
  description: string;
  linkUrl?: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'pwc-launchpad',
    group: 'Programs',
    title: 'PwC Advisory Launchpad Program',
    organization: 'PwC AC India (07-08-2026)',
    description:
      'Completed the Advisory Launchpad Program with Certificate of Participation, strengthening enterprise technology readiness and consulting fundamentals.',
    linkUrl: '/documents/PwC_Advisory_Launchpad_Certificate.jpg',
  },
  {
    id: 'academic-klu',
    group: 'Academic',
    title: '9.57 / 10 CGPA in B.Tech CSE',
    organization: 'KL University (2023–2027)',
    description:
      'Maintained strong academic standing across core Computer Science coursework alongside hands-on project development and industry internship training.',
  },
  {
    id: 'academic-mpc',
    group: 'Academic',
    title: '98% Score in Intermediate (MPC)',
    organization: 'Bhavishya Junior College (2021–2023)',
    description:
      'Achieved 98% aggregate across Mathematics, Physics, and Chemistry, establishing strong quantitative problem-solving discipline.',
  },
  {
    id: 'coding-dsa',
    group: 'Coding',
    title: 'Algorithmic & Language Problem Solving',
    organization: 'Java · Python · C++ · SQL',
    description:
      'Continuous practice in data structures, algorithmic problem solving, and relational database querying across coding platforms. (Editable: add LeetCode / HackerRank profile links in portfolio.ts)',
    linkUrl: 'https://github.com/NokeshK',
  },
  {
    id: 'tech-ai-fullstack',
    group: 'Technical Activities',
    title: 'Multi-Domain Engineering Projects & Applied AI Workflows',
    organization: 'Independent & Internship Builds',
    description:
      'Designed and implemented projects spanning Spring Boot microservices, LangGraph multi-agent orchestration, n8n automations, and end-to-end taxi analytics.',
    linkUrl: 'https://github.com/NokeshK',
  },
];
