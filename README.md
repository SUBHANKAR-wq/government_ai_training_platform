# GovAI Productivity Assistant

> **Practical AI Tools for Smarter Government Administration**

A full-stack government AI training and demonstration platform built for capacity-building workshops and training sessions for government officers and administrative staff.

---

## 🎯 Overview

GovAI Productivity Assistant is a purpose-built **hands-on AI training platform** that demonstrates how Artificial Intelligence can improve productivity in government offices.

It is **not** a generic chatbot. It is a structured training application with 4 modules covering realistic government-office workflows.

---

## 📦 Training Modules

| # | Module | What it demonstrates |
|---|--------|---------------------|
| 01 | **Official Communication** | Draft letters, notices, agendas, action points and follow-up communications |
| 02 | **Document Executive Summary** | Transform lengthy government orders into actionable summaries |
| 03 | **Citizen Grievance Assistant** | Categorize, prioritize and respond to citizen complaints |
| 04 | **Data Analysis & Briefing** | Analyze office datasets and generate management briefings |

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + TypeScript + Vite |
| Styling | Tailwind CSS |
| Charts | Recharts |
| Icons | Lucide React |
| Backend | Node.js + Express + TypeScript |
| File Processing | pdf-parse, mammoth, papaparse, xlsx |
| AI Provider | Swappable (Mock Mode default / OpenAI-compatible) |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm 9+

### 1. Clone / Download the project

```bash
git clone <your-repo-url>
cd interactive_ai_trainning
```

### 2. Install all dependencies

```bash
npm install
npm run install:all
```

### 3. Configure environment

Copy the backend environment file:
```bash
copy backend\.env.example backend\.env
```

The default configuration uses **Mock AI Mode** — no API key required.

### 4. Start both servers

```bash
npm run dev
```

This starts:
- **Backend** at `http://localhost:3001`
- **Frontend** at `http://localhost:5173`

Open your browser at: **http://localhost:5173**

---

## ⚙️ Configuration

### Demo Mode (Default — No API Key Required)

The application works out-of-the-box in **Demo Mode** with pre-built realistic government-domain responses.

`backend/.env`:
```
AI_PROVIDER=mock
PORT=3001
FRONTEND_URL=http://localhost:5173
```

A **"Demo Mode Active"** badge appears in the sidebar.

### API Mode (Connect Real AI)

To connect a real AI API:

`backend/.env`:
```
AI_PROVIDER=openai
AI_API_KEY=your_api_key_here
AI_MODEL=gpt-4o-mini
AI_BASE_URL=https://api.openai.com/v1
PORT=3001
FRONTEND_URL=http://localhost:5173
```

The `AI_BASE_URL` can point to any OpenAI-compatible API endpoint (Ollama, Azure OpenAI, etc.).

---

## 📁 Project Structure

```
interactive_ai_trainning/
├── frontend/                  # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/        # AppShell, Sidebar, Header
│   │   │   └── common/        # Reusable UI components
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx
│   │   │   ├── ResponsibleAI.tsx
│   │   │   ├── TrainingGuide.tsx
│   │   │   ├── About.tsx
│   │   │   └── modules/       # 4 module pages
│   │   ├── services/          # API client
│   │   ├── types/             # TypeScript interfaces
│   │   └── context/           # App state
│   └── package.json
├── backend/                   # Node.js backend
│   ├── src/
│   │   ├── routes/            # API route handlers
│   │   ├── services/          # AIService, MockAIProvider, OpenAIProvider
│   │   ├── processors/        # PDF, DOCX, CSV processors
│   │   ├── middleware/        # Upload, error handling
│   │   ├── data/              # Sample training data
│   │   └── types/             # Shared TypeScript types
│   ├── .env                   # Environment config (not committed)
│   ├── .env.example
│   └── package.json
└── package.json               # Root (concurrent dev scripts)
```

---

## 🔐 Privacy & Security

- **No sensitive data persistence** — files are processed and deleted immediately
- **Session-based processing** — no data stored between sessions
- **API keys via environment variables only** — never hard-coded
- **Privacy gates** — Module 3 (Grievance) has a mandatory privacy acknowledgement
- All sample data is **synthetic and fictional**

---

## 🤖 AI Safety Rules

1. AI generates drafts only — human review is mandatory
2. Never enter Aadhaar numbers, phone numbers, or personal data
3. Never enter classified or restricted government documents
4. Always verify names, dates, deadlines and legal provisions
5. AI output is never final without authorized human approval

---

## 🌐 Deployment

For GitHub Pages (frontend only, static mode):
```bash
cd frontend
npm run build
# Deploy /dist folder
```

For full-stack deployment, deploy backend and frontend separately.
Update `VITE_API_URL` in frontend `.env` for production.

---

## 📄 License

This application is for **training and demonstration purposes only**.

All sample data is fictional. No actual government records are used or stored.

AI-generated output must be reviewed by authorized officers before official use.

---

*GovAI Productivity Assistant v1.0 — Practical AI Tools for Smarter Government Administration*
