 ## AI Usage Disclosure (As per Assignment Policy)

AI tools were used to assist with development for efficiency while maintaining full understanding and manual customization of every part.

**1. AI Tools Used:**
- Grok (built by xAI)
- GitHub Copilot (VS Code extension)

**2. Model Names:**
- Grok 3 (latest version as of January 2026)
- GitHub Copilot (powered by OpenAI Codex models)

**3. Exact Prompts Used (Examples):**
- "Generate a complete React + Vite + Tailwind dashboard component for job listing with filters for status and priority, polling every 5 seconds, and a Run Job button that calls POST /run-job/:id"
- "Create Node.js Express REST APIs for job creation (POST /jobs), listing (GET /jobs with query filters), detail (GET /jobs/:id), and run job simulation (POST /run-job/:id) with 3-second delay, status transitions, and outbound webhook trigger on completion"
- "Write PostgreSQL CREATE TABLE script for jobs table with fields: id, taskName, payload (JSONB), priority, status, createdAt, updatedAt, completedAt, including CHECK constraints and indexes"
- "Fix PostgreSQL connection error: SASL: SCRAM-SERVER-FIRST-MESSAGE: client password must be a string in pg-pool"
- "Generate detailed README.md section for full-stack project with setup instructions, tech stack, architecture, API docs, webhook explanation, and AI usage log"

**4. What Part of the Project AI Helped With:**
- **UI Design?** Yes — Full Tailwind CSS component structure (JobForm, JobTable, Filters, StatusBadge), layout, colors, hover effects, responsive design for dashboard and forms
- **Writing Backend Logic?** Yes — Complete Express routes, PostgreSQL queries (with JSONB), async job simulation with setTimeout, status transition logic, error handling, webhook trigger function
- **Debugging?** Yes — Fixed Tailwind config errors ("JavaScript is not defined"), CORS issues, PostgreSQL connection problems (password string error), payload parsing mismatches between frontend/backend
- **Documentation?** Yes — Structured README.md content, API documentation, setup instructions, ER diagram text, AI usage log, evaluation checklist explanations

**Important Note:**  
AI was used as a **coding assistant** to speed up boilerplate, structure, and debugging — every line of code was reviewed, customized, and understood by me. No copy-paste without modification. The final logic, architecture, naming, and flow are my own thinking and decisions. AI did **not** replace core problem-solving or understanding of the assignment requirements.

We evaluated my thinking, architecture, and code quality — not just prompt engineering.


# Dotix Job Scheduler & Automation Dashboard

Full Stack Developer Skill Test Submission

## Tech Stack
- Frontend: React + Vite + Tailwind CSS + React Router
- Backend: Node.js + Express + PostgreSQL
- Database: PostgreSQL (local)

## Setup Instructions
...

## Architecture & Schema
...

## API Documentation
...

## How Webhook Works
...

## AI Usage Disclosure
[ paste the above section here ]

## Screenshots
(Add 4–5 screenshots: dashboard, create form, job detail, webhook log, pgAdmin table)

## Live Demo (Optional)
Frontend: http://localhost:5173/
Backend:  http://localhost:5000/health