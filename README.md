# 🎯 Job Radar — AI-Powered Daily Job Digest

> Upload your resume. Set your preferences. Get a personalized job digest every morning — powered by Claude AI.

![Job Radar](https://img.shields.io/badge/React-18-61DAFB?logo=react) ![Node.js](https://img.shields.io/badge/Node.js-20-339933?logo=node.js) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript) ![Anthropic](https://img.shields.io/badge/Claude-AI-orange)

## ✨ Features

- **Resume Parsing** — Upload PDF/DOCX, AI extracts skills, experience, and role intent automatically
- **Smart Profile Building** — Detects primary skills, secondary skills, years of experience, and target roles
- **Preference Engine** — Choose work type (Remote / Hybrid / On-site) and preferred locations
- **AI Job Matching** — Claude scores each job opportunity out of 10 with a one-line reason
- **Daily Digest Generation** — Produces a ready-to-copy automation prompt tailored to your exact profile
- **Streaming Responses** — Real-time AI streaming for a snappy UX
- **Cron-ready** — Backend supports scheduled daily digest emails (nodemailer + node-cron)

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Vite, TailwindCSS |
| Backend | Node.js, Express, TypeScript |
| AI | Anthropic Claude API (claude-sonnet-4-20250514) |
| PDF Parsing | pdf-parse |
| DOCX Parsing | mammoth |
| File Upload | Multer |
| Scheduling | node-cron |
| Email | Nodemailer |

## 📁 Project Structure

```
job-radar/
├── frontend/                  # React + Vite + TypeScript
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   │   ├── UploadZone.tsx
│   │   │   ├── ProfileCard.tsx
│   │   │   ├── JobCard.tsx
│   │   │   ├── SkillTag.tsx
│   │   │   ├── StepIndicator.tsx
│   │   │   └── PreferenceGrid.tsx
│   │   ├── pages/
│   │   │   ├── UploadPage.tsx
│   │   │   ├── ProfilePage.tsx
│   │   │   ├── PreferencesPage.tsx
│   │   │   └── DigestPage.tsx
│   │   ├── hooks/
│   │   │   ├── useResumeUpload.ts
│   │   │   └── useJobDigest.ts
│   │   ├── utils/
│   │   │   └── api.ts
│   │   ├── types/
│   │   │   └── index.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.js
│
├── backend/                   # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── routes/
│   │   │   ├── resume.ts      # POST /api/resume/parse
│   │   │   └── digest.ts      # POST /api/digest/generate, GET /api/digest/prompt
│   │   ├── services/
│   │   │   ├── resumeParser.ts   # PDF/DOCX text extraction
│   │   │   ├── claudeService.ts  # Anthropic API calls
│   │   │   └── digestService.ts  # Job digest generation logic
│   │   ├── middleware/
│   │   │   ├── upload.ts      # Multer config
│   │   │   └── errorHandler.ts
│   │   ├── utils/
│   │   │   └── promptBuilder.ts
│   │   └── index.ts           # Express app entry
│   ├── package.json
│   └── tsconfig.json
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Anthropic API key → [console.anthropic.com](https://console.anthropic.com)

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/job-radar.git
cd job-radar

# Install backend deps
cd backend && npm install

# Install frontend deps
cd ../frontend && npm install
```

### 2. Environment Variables

```bash
# backend/.env
ANTHROPIC_API_KEY=sk-ant-...
PORT=3001
FRONTEND_URL=http://localhost:5173

# Optional: for daily email digests
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your@gmail.com
SMTP_PASS=your-app-password
DIGEST_EMAIL=where-to-send@gmail.com
```

### 3. Run in Development

```bash
# Terminal 1 — Backend
cd backend && npm run dev

# Terminal 2 — Frontend
cd frontend && npm run dev
```

App runs at `http://localhost:5173`

### 4. Build for Production

```bash
cd frontend && npm run build
cd backend && npm run build && npm start
```

## 🔌 API Endpoints

### `POST /api/resume/parse`
Upload a resume (PDF/DOCX/TXT), get back extracted profile.

**Request:** `multipart/form-data` with `file` field  
**Response:**
```json
{
  "name": "Dev Singh Chauhan",
  "role": "Senior Frontend Engineer",
  "yearsOfExperience": 4,
  "primarySkills": ["React", "TypeScript", "Redux"],
  "secondarySkills": ["Angular", "Jest", "CI/CD"],
  "companies": ["UKG", "Ecom Express"],
  "targetRoles": ["Frontend Developer", "Senior Software Engineer"]
}
```

### `POST /api/digest/generate`
Generate AI job match analysis for a profile + preferences.

**Request:**
```json
{
  "profile": { "name": "...", "primarySkills": [...], ... },
  "preferences": {
    "workType": "Remote",
    "locations": ["Gurugram", "Noida"],
    "expLevel": "Mid-level (3-5 yrs)",
    "minSalaryLPA": 25
  }
}
```
**Response:** Streamed text (SSE)

### `POST /api/digest/prompt`
Get the automation prompt string for a profile.

## ⏰ Daily Cron (Optional)

Set `ENABLE_CRON=true` in `.env` and configure SMTP to receive a daily email at 9 AM with your job digest.

## 🧠 How the AI Works

1. Resume text is extracted via `pdf-parse` / `mammoth`
2. Text is sent to Claude with a structured extraction prompt → returns JSON profile
3. Profile + preferences are composed into a job search prompt
4. Claude generates scored job recommendations (simulated sources — real scraping requires Apify/SerpAPI)
5. Scores, reasoning, and salary estimates streamed back to frontend

## 📈 Roadmap

- [ ] Real job scraping via SerpAPI / Apify
- [ ] User accounts + saved digests history
- [ ] Email scheduling UI
- [ ] Browser extension for one-click apply tracking
- [ ] Slack/WhatsApp notification integration

## 📄 License
MIT
