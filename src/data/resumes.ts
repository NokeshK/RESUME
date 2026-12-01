import type { RoleLensId } from './portfolio';

export interface RoleResumeOption {
  id: string;
  roleTitle: string;
  shortRole: string;
  lens: RoleLensId;
  fileName: string;
  fileUrl: string;
  focusSummary: string;
  highlightedSkills: string[];
  featuredProject: string;
  isPrimary?: boolean;
}

/**
 * RESUME UPDATE SYSTEM:
 * To replace any resume PDF, simply overwrite the matching file inside `public/resumes/`
 * (keeping the same filename) OR update `fileUrl` / `fileName` below.
 * Run `npm run generate-resumes` anytime to regenerate the baseline ATS-friendly PDFs.
 */
export const ROLE_RESUMES: RoleResumeOption[] = [
  {
    id: 'general',
    roleTitle: 'General Engineering Resume',
    shortRole: 'All-Rounder (CSE)',
    lens: 'all',
    fileName: 'Nokesh_Kothagundla_General_Resume.pdf',
    fileUrl: '/resumes/Nokesh_Kothagundla_General_Resume.pdf',
    focusSummary:
      'Balanced overview highlighting Full Stack Engineering, Infosys ML Internship, Generative AI Agents, Data Engineering, and 9.57/10 CGPA.',
    highlightedSkills: ['Java', 'Python', 'React.js', 'Spring Boot', 'LangGraph', 'SQL', 'Docker'],
    featuredProject: 'All 3 Flagship Projects',
    isPrimary: true,
  },
  {
    id: 'fullstack',
    roleTitle: 'Full Stack Developer',
    shortRole: 'Full Stack',
    lens: 'fullstack',
    fileName: 'Nokesh_Kothagundla_Full_Stack_Developer_Resume.pdf',
    fileUrl: '/resumes/Nokesh_Kothagundla_Full_Stack_Developer_Resume.pdf',
    focusSummary:
      'Prioritizes React.js, Java, Spring Boot, Spring Security (JWT/RBAC), MySQL, MongoDB, REST APIs, and Dockerized web platforms.',
    highlightedSkills: ['React.js', 'Java', 'Spring Boot', 'Spring Security', 'MySQL', 'Docker'],
    featuredProject: 'Healthcare Appointment Management System',
  },
  {
    id: 'software-engineer',
    roleTitle: 'Software Engineer',
    shortRole: 'Software Eng',
    lens: 'all',
    fileName: 'Nokesh_Kothagundla_Software_Engineer_Resume.pdf',
    fileUrl: '/resumes/Nokesh_Kothagundla_Software_Engineer_Resume.pdf',
    focusSummary:
      'Emphasizes CS fundamentals (Java, Python, C++, DBMS), full-stack system design, REST architectures, and Infosys internship experience.',
    highlightedSkills: ['Java', 'Python', 'C++', 'Spring Boot', 'React.js', 'DBMS', 'Git'],
    featuredProject: 'Healthcare System & AI Research Agent',
  },
  {
    id: 'ai-ml',
    roleTitle: 'AI / ML Engineer',
    shortRole: 'AI / ML & GenAI',
    lens: 'ai-ml',
    fileName: 'Nokesh_Kothagundla_AI_ML_Engineer_Resume.pdf',
    fileUrl: '/resumes/Nokesh_Kothagundla_AI_ML_Engineer_Resume.pdf',
    focusSummary:
      'Lead-focused on LangGraph multi-agent workflows, OpenAI APIs, LLMs, Prompt Engineering, n8n, and Infosys Springboard ML Internship.',
    highlightedSkills: ['Python', 'LangGraph', 'OpenAI APIs', 'AI Agents', 'Machine Learning', 'n8n'],
    featuredProject: 'AI Research Agent System',
  },
  {
    id: 'data-scientist',
    roleTitle: 'Data Scientist',
    shortRole: 'Data Scientist',
    lens: 'data',
    fileName: 'Nokesh_Kothagundla_Data_Scientist_Resume.pdf',
    fileUrl: '/resumes/Nokesh_Kothagundla_Data_Scientist_Resume.pdf',
    focusSummary:
      'Highlights Infosys ML Internship, Python, Pandas, NumPy, EDA, statistical analysis, predictive modeling, and model evaluation.',
    highlightedSkills: ['Python', 'Pandas', 'NumPy', 'EDA', 'Predictive Modeling', 'Google Colab'],
    featuredProject: 'Taxi Data Analytics and Prediction Engine',
  },
  {
    id: 'data-analyst',
    roleTitle: 'Data Analyst',
    shortRole: 'Data Analyst',
    lens: 'data',
    fileName: 'Nokesh_Kothagundla_Data_Analyst_Resume.pdf',
    fileUrl: '/resumes/Nokesh_Kothagundla_Data_Analyst_Resume.pdf',
    focusSummary:
      'Focuses on SQL querying, Python data cleaning, exploratory data analysis, statistical insights, and interactive visualization.',
    highlightedSkills: ['SQL', 'Python', 'Pandas', 'Data Cleaning', 'EDA', 'Data Visualization'],
    featuredProject: 'Taxi Data Analytics and Prediction Engine',
  },
  {
    id: 'data-engineer',
    roleTitle: 'Data Engineer',
    shortRole: 'Data Engineer',
    lens: 'data',
    fileName: 'Nokesh_Kothagundla_Data_Engineer_Resume.pdf',
    fileUrl: '/resumes/Nokesh_Kothagundla_Data_Engineer_Resume.pdf',
    focusSummary:
      'Centers on SQL, ETL fundamentals, data processing pipelines, data integration, MySQL/MongoDB storage, Python, and Docker.',
    highlightedSkills: ['SQL', 'Data Processing', 'ETL Fundamentals', 'Data Pipelines', 'Python', 'MySQL'],
    featuredProject: 'Taxi Data Analytics and Prediction Engine',
  },
  {
    id: 'backend',
    roleTitle: 'Backend Developer',
    shortRole: 'Backend Dev',
    lens: 'backend',
    fileName: 'Nokesh_Kothagundla_Backend_Developer_Resume.pdf',
    fileUrl: '/resumes/Nokesh_Kothagundla_Backend_Developer_Resume.pdf',
    focusSummary:
      'Targets Java, Spring Boot, Spring Security, JWT/RBAC, REST API architecture, MySQL/MongoDB optimization, Postman, and Docker.',
    highlightedSkills: ['Java', 'Spring Boot', 'Spring Security', 'REST APIs', 'MySQL', 'MongoDB'],
    featuredProject: 'Healthcare Appointment Management System',
  },
];
