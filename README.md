# Nokesh Kothagundla — Engineering Portfolio

Recruiter-focused developer portfolio across **Software Engineering**, **Full Stack Development**, **AI/ML & Generative AI**, **Data Science**, **Data Analytics**, and **Data Engineering**.

## Quick Commands

```bash
npm install
npm run dev
npm run build
```

## Resume & Shared Document Update System

1. **Replace Role-Based Resume PDFs**:
   Overwrite any matching PDF inside `public/resumes/` (keep the filename or update `src/data/resumes.ts`):
   - `Nokesh_Kothagundla_General_Resume.pdf`
   - `Nokesh_Kothagundla_Full_Stack_Developer_Resume.pdf`
   - `Nokesh_Kothagundla_Software_Engineer_Resume.pdf`
   - `Nokesh_Kothagundla_AI_ML_Engineer_Resume.pdf`
   - `Nokesh_Kothagundla_Data_Scientist_Resume.pdf`
   - `Nokesh_Kothagundla_Data_Analyst_Resume.pdf`
   - `Nokesh_Kothagundla_Data_Engineer_Resume.pdf`
   - `Nokesh_Kothagundla_Backend_Developer_Resume.pdf`

   You can also regenerate the built-in ATS-friendly baseline PDFs anytime with:
   ```bash
   npm run generate-resumes
   ```

2. **Sync Shared Team PDFs / Certificates**:
   Drop PDFs or documents into `/Users/nokeshkothagundla/Desktop/untitled folder` (or directly into `public/documents/`) and run:
   ```bash
   npm run sync-docs
   ```
   This updates `src/data/sharedDocuments.json` so all shared documents appear automatically in the **Shared Certificates & Team Documents Vault** on the site.

3. **Update Certifications, Projects, or Links**:
   - Personal details, skills, certifications, and achievements: `src/data/portfolio.ts`
   - Featured projects and case study details: `src/data/projects.ts`
   - Role resume metadata: `src/data/resumes.ts`
