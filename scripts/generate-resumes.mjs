import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve(process.cwd(), 'public', 'resumes');
fs.mkdirSync(OUT_DIR, { recursive: true });

function escapePdfText(str) {
  return String(str)
    .replace(/[^\x20-\x7E]/g, (ch) => {
      if (ch === '\u2013' || ch === '\u2014') return '-';
      if (ch === '\u2022') return '*';
      return ' ';
    })
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text, maxChars) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';
  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ' ' + word;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function buildPdfBuffer(spec) {
  // US Letter: 612 x 792 pt
  const ops = [];
  let y = 748;
  const left = 46;
  const right = 566;

  const addText = (text, x, size, bold = false, rgb = [0.09, 0.12, 0.18]) => {
    const font = bold ? '/F2' : '/F1';
    ops.push(
      `BT ${font} ${size} Tf ${rgb[0]} ${rgb[1]} ${rgb[2]} rg 1 0 0 1 ${x} ${y.toFixed(1)} Tm (${escapePdfText(text)}) Tj ET`
    );
  };

  const addRule = (rgb = [0.8, 0.84, 0.9]) => {
    ops.push(`${rgb[0]} ${rgb[1]} ${rgb[2]} RG 0.8 w ${left} ${y.toFixed(1)} m ${right} ${y.toFixed(1)} l S`);
  };

  // Header
  addText('NOKESH KOTHAGUNDLA', left, 19, true, [0.05, 0.08, 0.14]);
  y -= 16;
  addText(spec.targetRoleTitle, left, 11, true, [0.06, 0.38, 0.62]);
  y -= 14;
  addText(
    'Vijayawada, Andhra Pradesh, India  |  kothagundlanokesh@gmail.com  |  github.com/NokeshK',
    left,
    9,
    false,
    [0.28, 0.33, 0.42]
  );
  y -= 12;
  addText('linkedin.com/in/nokesh-kothagundla-21323932b', left, 9, false, [0.28, 0.33, 0.42]);
  y -= 10;
  addRule([0.06, 0.38, 0.62]);
  y -= 16;

  const addSectionHeading = (title) => {
    if (y < 90) return;
    addText(title.toUpperCase(), left, 10.5, true, [0.06, 0.38, 0.62]);
    y -= 5;
    addRule([0.84, 0.88, 0.93]);
    y -= 13;
  };

  // Summary
  addSectionHeading('Professional Summary');
  for (const line of wrapText(spec.summary, 94)) {
    addText(line, left, 9.5, false, [0.15, 0.18, 0.24]);
    y -= 12.5;
  }
  y -= 6;

  // Education
  addSectionHeading('Education');
  addText('KL University - B.Tech in Computer Science and Engineering', left, 10, true);
  addText('2023 - 2027  |  CGPA: 9.57 / 10', 415, 9.5, true, [0.06, 0.38, 0.62]);
  y -= 13;
  addText('Bhavishya Junior College - Intermediate (MPC)', left, 9.5, false);
  addText('2021 - 2023  |  Percentage: 98%', 428, 9.5, false, [0.25, 0.3, 0.38]);
  y -= 16;

  // Technical Skills
  addSectionHeading('Technical Skills');
  for (const row of spec.skillGroups) {
    const label = `${row.label}: `;
    const full = `${label}${row.items.join(', ')}`;
    const wrapped = wrapText(full, 94);
    wrapped.forEach((line, idx) => {
      addText(line, left, 9.2, idx === 0 && line.startsWith(label) ? false : false, [0.15, 0.18, 0.24]);
      y -= 12;
    });
  }
  y -= 6;

  // Internship Experience
  addSectionHeading('Experience');
  addText('Infosys Limited - Machine Learning Intern (Infosys Springboard Internship 6.0)', left, 10, true);
  y -= 13;
  addText('September 2025 - December 2025', left, 9, true, [0.28, 0.33, 0.42]);
  y -= 13;
  const expBullets = [
    'Worked with Python and Google Colab for structured experimentation and model workflows.',
    'Performed data cleaning, preprocessing, and exploratory data analysis on project datasets.',
    'Implemented machine learning models and conducted predictive analytics and model evaluation.',
  ];
  for (const b of expBullets) {
    for (const line of wrapText(`- ${b}`, 92)) {
      addText(line, left + 6, 9.2, false, [0.15, 0.18, 0.24]);
      y -= 12;
    }
  }
  y -= 6;

  // Projects
  addSectionHeading('Key Projects');
  for (const proj of spec.projects) {
    if (y < 95) break;
    addText(`${proj.title}  [${proj.stack}]`, left, 9.8, true);
    y -= 12.5;
    for (const b of proj.bullets) {
      for (const line of wrapText(`- ${b}`, 92)) {
        addText(line, left + 6, 9.1, false, [0.15, 0.18, 0.24]);
        y -= 11.8;
      }
    }
    y -= 4;
  }

  // Certifications
  if (y > 90) {
    y -= 2;
    addSectionHeading('Certifications & Programs');
    const certs = [
      'AWS Certified Cloud Practitioner  |  MongoDB Certified Associate Developer (License # MDBe52a22p34w)',
      'Programming in Java (NPTEL, IIT Kharagpur)  |  GitHub Foundations  |  PwC Advisory Launchpad',
      'Cambridge English Linguaskill General (Average Score 143, Speaking 164 / CEFR B2)',
    ];
    for (const c of certs) {
      addText(c, left, 9.2, false, [0.15, 0.18, 0.24]);
      y -= 12.5;
    }
  }

  const streamContent = ops.join('\n');
  const objects = [];
  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  objects.push('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');
  objects.push(
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n'
  );
  objects.push('4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n');
  objects.push('5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n');
  objects.push(
    `6 0 obj\n<< /Length ${Buffer.byteLength(streamContent, 'utf8')} >>\nstream\n${streamContent}\nendstream\nendobj\n`
  );

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += obj;
  }
  const xrefOffset = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  return Buffer.from(pdf, 'utf8');
}

const ALL_PROJECTS = {
  healthcare: {
    title: 'Healthcare Appointment Management System',
    stack: 'Java, Spring Boot, React.js, MySQL, Docker',
    bullets: [
      'Engineered a full-stack healthcare appointment platform with REST API architecture and MySQL persistence.',
      'Implemented JWT authentication, Spring Security, and role-based access for admin and patient dashboards.',
      'Supported appointment booking, rescheduling, cancellation, and containerized deployment with Docker.',
    ],
  },
  aiAgent: {
    title: 'AI Research Agent System',
    stack: 'Python, LangGraph, OpenAI APIs, n8n',
    bullets: [
      'Built a multi-agent AI research automation workflow orchestrating parallel research tasks via LangGraph.',
      'Integrated external APIs and n8n automation to synthesize structured research outputs and reduce manual lookup.',
    ],
  },
  taxi: {
    title: 'Taxi Data Analytics and Prediction Engine',
    stack: 'Python, Pandas, NumPy, SQL, Data Visualization',
    bullets: [
      'Processed real-world taxi datasets with structured data transformation, cleaning, and exploratory analysis.',
      'Developed predictive models and interactive insights for trip patterns and analytics workflows.',
    ],
  },
};

const ROLE_SPECS = [
  {
    filename: 'Nokesh_Kothagundla_General_Resume.pdf',
    targetRoleTitle: 'Computer Science Engineering Student  |  Software, AI & Data Engineering',
    summary:
      'B.Tech CSE student at KL University (9.57/10 CGPA) and Infosys Springboard Machine Learning Intern with hands-on experience building full-stack web platforms (Java, Spring Boot, React.js), multi-agent Generative AI systems (LangGraph, OpenAI APIs), and analytical data pipelines (Python, SQL).',
    skillGroups: [
      { label: 'Languages', items: ['Java', 'Python', 'C++', 'SQL', 'JavaScript'] },
      { label: 'Full Stack & Backend', items: ['React.js', 'Spring Boot', 'Spring Security', 'REST APIs', 'MySQL', 'MongoDB'] },
      { label: 'AI & Data', items: ['Machine Learning', 'Generative AI', 'LangGraph', 'AI Agents', 'Pandas', 'NumPy', 'ETL'] },
      { label: 'Tools & Cloud', items: ['Git', 'GitHub', 'Docker', 'Postman', 'Google Colab', 'AWS Cloud Practitioner'] },
    ],
    projects: [ALL_PROJECTS.healthcare, ALL_PROJECTS.aiAgent, ALL_PROJECTS.taxi],
  },
  {
    filename: 'Nokesh_Kothagundla_Full_Stack_Developer_Resume.pdf',
    targetRoleTitle: 'Full Stack Developer  (Java, Spring Boot, React.js, SQL)',
    summary:
      'Full Stack Developer and CSE undergraduate (9.57/10 CGPA) experienced in architecting end-to-end web applications using React.js, Java, Spring Boot, Spring Security, MySQL, and Docker, complemented by applied AI and data workflows.',
    skillGroups: [
      { label: 'Frontend', items: ['React.js', 'HTML', 'CSS', 'JavaScript'] },
      { label: 'Backend & Security', items: ['Java', 'Spring Boot', 'Spring Security', 'REST APIs', 'JWT Authentication'] },
      { label: 'Databases & DevOps', items: ['MySQL', 'MongoDB', 'DBMS', 'Docker', 'Git', 'GitHub', 'Postman'] },
      { label: 'AI & Scripting', items: ['Python', 'OpenAI APIs', 'LangGraph', 'n8n'] },
    ],
    projects: [ALL_PROJECTS.healthcare, ALL_PROJECTS.aiAgent, ALL_PROJECTS.taxi],
  },
  {
    filename: 'Nokesh_Kothagundla_Software_Engineer_Resume.pdf',
    targetRoleTitle: 'Software Engineer  (Java, Python, C++, Full Stack Systems)',
    summary:
      'Computer Science Engineering student at KL University (9.57/10 CGPA) with strong foundations in OOP, DBMS, RESTful architectures, and full-stack engineering, paired with internship experience in ML pipelines at Infosys Limited.',
    skillGroups: [
      { label: 'Languages', items: ['Java', 'Python', 'C++', 'SQL', 'JavaScript'] },
      { label: 'Application Engineering', items: ['Spring Boot', 'React.js', 'REST APIs', 'Spring Security', 'Docker'] },
      { label: 'Databases & Systems', items: ['MySQL', 'MongoDB', 'DBMS', 'Git', 'GitHub', 'Postman'] },
      { label: 'Applied AI & Analytics', items: ['Machine Learning', 'LangGraph', 'OpenAI APIs', 'Pandas', 'NumPy'] },
    ],
    projects: [ALL_PROJECTS.healthcare, ALL_PROJECTS.aiAgent, ALL_PROJECTS.taxi],
  },
  {
    filename: 'Nokesh_Kothagundla_AI_ML_Engineer_Resume.pdf',
    targetRoleTitle: 'AI / ML & Generative AI Engineer  (Python, LangGraph, LLMs)',
    summary:
      'AI/ML and Generative AI focused CSE student (9.57/10 CGPA) and Infosys Springboard Machine Learning Intern skilled in multi-agent LLM orchestration (LangGraph, OpenAI APIs), prompt engineering, predictive modeling, and Python ML workflows.',
    skillGroups: [
      { label: 'AI & Generative AI', items: ['Machine Learning', 'Generative AI', 'LLMs', 'Prompt Engineering', 'AI Agents', 'LangGraph', 'OpenAI APIs'] },
      { label: 'Data & Modeling', items: ['Python', 'Pandas', 'NumPy', 'Exploratory Data Analysis', 'Predictive Modeling', 'Google Colab'] },
      { label: 'Automation & APIs', items: ['n8n', 'REST APIs', 'Spring Boot', 'Docker'] },
      { label: 'Languages & Databases', items: ['Python', 'Java', 'C++', 'SQL', 'MongoDB', 'MySQL'] },
    ],
    projects: [ALL_PROJECTS.aiAgent, ALL_PROJECTS.taxi, ALL_PROJECTS.healthcare],
  },
  {
    filename: 'Nokesh_Kothagundla_Data_Scientist_Resume.pdf',
    targetRoleTitle: 'Data Scientist  (Python, Statistical Analysis, Predictive Modeling)',
    summary:
      'Data Science focused CSE undergraduate (9.57/10 CGPA) and Infosys Springboard Machine Learning Intern experienced in data preprocessing, exploratory data analysis, statistical reasoning, predictive modeling, and model evaluation.',
    skillGroups: [
      { label: 'Data Science & ML', items: ['Python', 'Pandas', 'NumPy', 'Machine Learning', 'Predictive Modeling', 'Statistical Analysis'] },
      { label: 'Analysis & Exploration', items: ['Data Cleaning', 'Exploratory Data Analysis', 'Data Visualization', 'Google Colab'] },
      { label: 'Data & Querying', items: ['SQL', 'MySQL', 'MongoDB', 'ETL Fundamentals', 'Data Processing'] },
      { label: 'AI & Engineering', items: ['LLMs', 'OpenAI APIs', 'LangGraph', 'Git', 'Docker'] },
    ],
    projects: [ALL_PROJECTS.taxi, ALL_PROJECTS.aiAgent, ALL_PROJECTS.healthcare],
  },
  {
    filename: 'Nokesh_Kothagundla_Data_Analyst_Resume.pdf',
    targetRoleTitle: 'Data Analyst  (SQL, Python, EDA, Data Visualization)',
    summary:
      'Analytical CSE student (9.57/10 CGPA) and Infosys Machine Learning Intern skilled in SQL querying, data cleaning, exploratory data analysis, statistical analysis, and visual insight generation across real-world datasets.',
    skillGroups: [
      { label: 'Analytics & Visualization', items: ['SQL', 'Python', 'Pandas', 'NumPy', 'Exploratory Data Analysis', 'Data Visualization'] },
      { label: 'Statistical & Modeling', items: ['Data Cleaning', 'Statistical Analysis', 'Predictive Modeling', 'Google Colab'] },
      { label: 'Databases & ETL', items: ['MySQL', 'MongoDB', 'DBMS', 'Data Processing', 'ETL Fundamentals'] },
      { label: 'Tools & Automation', items: ['Git', 'GitHub', 'n8n', 'Postman'] },
    ],
    projects: [ALL_PROJECTS.taxi, ALL_PROJECTS.aiAgent, ALL_PROJECTS.healthcare],
  },
  {
    filename: 'Nokesh_Kothagundla_Data_Engineer_Resume.pdf',
    targetRoleTitle: 'Data Engineer  (SQL, Python, ETL, Data Pipelines)',
    summary:
      'Computer Science Engineering student (9.57/10 CGPA) focused on data engineering fundamentals, SQL databases, ETL workflows, data transformation pipelines, and containerized backend systems using Python, Java, MySQL, MongoDB, and Docker.',
    skillGroups: [
      { label: 'Data Engineering', items: ['SQL', 'Data Processing', 'ETL Fundamentals', 'Data Pipelines', 'Data Integration'] },
      { label: 'Languages & Processing', items: ['Python', 'Java', 'Pandas', 'NumPy', 'Data Cleaning'] },
      { label: 'Storage & Backend', items: ['MySQL', 'MongoDB', 'DBMS', 'REST APIs', 'Spring Boot'] },
      { label: 'Infrastructure & Tools', items: ['Docker', 'Git', 'GitHub', 'AWS Cloud Practitioner', 'n8n'] },
    ],
    projects: [ALL_PROJECTS.taxi, ALL_PROJECTS.healthcare, ALL_PROJECTS.aiAgent],
  },
  {
    filename: 'Nokesh_Kothagundla_Backend_Developer_Resume.pdf',
    targetRoleTitle: 'Backend Developer  (Java, Spring Boot, Security, SQL & NoSQL)',
    summary:
      'Backend Developer and CSE undergraduate (9.57/10 CGPA) specializing in Java, Spring Boot, Spring Security (JWT & RBAC), REST API design, relational and NoSQL databases (MySQL, MongoDB), and Dockerized deployments.',
    skillGroups: [
      { label: 'Backend Frameworks', items: ['Java', 'Spring Boot', 'Spring Security', 'REST APIs', 'JWT Authentication'] },
      { label: 'Databases & Data', items: ['MySQL', 'MongoDB', 'DBMS', 'SQL', 'Database Optimization'] },
      { label: 'DevOps & Testing', items: ['Docker', 'Postman', 'Git', 'GitHub', 'AWS Cloud Practitioner'] },
      { label: 'Python & AI Services', items: ['Python', 'OpenAI APIs', 'LangGraph', 'n8n'] },
    ],
    projects: [ALL_PROJECTS.healthcare, ALL_PROJECTS.aiAgent, ALL_PROJECTS.taxi],
  },
];

for (const spec of ROLE_SPECS) {
  const buf = buildPdfBuffer(spec);
  fs.writeFileSync(path.join(OUT_DIR, spec.filename), buf);
}

console.log(`Generated ${ROLE_SPECS.length} tailored PDF resumes in ${OUT_DIR}`);
