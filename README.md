# 🚀 SynthiCV — AI Resume Synthesizer & Career Intelligence Hub

A production-grade full-stack web application that allows users to create accounts, upload/paste resumes (PDF, DOCX, TXT), synthesize and parse their content with an intelligent ATS scoring engine, and view/manage saved resume history on a personalized career dashboard backed by MongoDB.

---

## 🌟 Key Features

1. **User Authentication & Profiles**
   - Secure registration and login with encrypted passwords (`bcryptjs`) and JSON Web Tokens (`jsonwebtoken`).
   - Profile personalization with target career roles and seniority levels.
   - Protected routes and persistent session management.

2. **Resume Synthesizer & AI Analysis Engine**
   - Multi-format file parsing: **PDF**, **DOCX**, **TXT**, and direct text paste.
   - **ATS Compatibility Score (0–100%)** with weighted sub-scores (Keywords, Formatting, Action Verbs, Quantifiable Metrics, Skills Diversity).
   - **Categorized Skills Matrix**: Technical Languages & Frameworks, Cloud & DevOps Tooling, Soft Skills.
   - **Synthesized Executive Summary**: Tailored candidate highlight reel.
   - **Strengths & Critical Improvements**: Concrete, actionable guidance to increase interview callbacks.
   - **Target Job Role Compatibility**: Percentage match for roles like Full Stack, Frontend, Backend, DevOps, and Data/AI.
   - **AI Bullet Point Enhancements**: Side-by-side Before vs. After comparisons turning passive bullets into quantified executive achievement statements.

3. **Personalized User Dashboard & Persistence**
   - MongoDB database connection (`Mongoose`) with built-in resilient local fallback engine.
   - Chronological synthesis history per user.
   - Key analytics: Total resumes analyzed, highest ATS score, average score, and total unique skills indexed.
   - Interactive report viewer and deletion management.
   - One-click print/export report to PDF.

4. **Modern UI/UX**
   - Glassmorphic dark mode styling with glowing accents, animated radial ATS progress gauge, and celebratory confetti animations.

---

## 🏗️ Architecture

```
sarthanks pro/
├── backend/                  # Node.js + Express REST API Server
│   ├── data/                 # Database connection & persistence layer
│   ├── middleware/           # JWT auth middleware
│   ├── models/               # User & ResumeAnalysis schemas
│   ├── routes/               # /api/auth & /api/resumes endpoints
│   ├── services/             # Intelligent Resume Synthesizer Engine
│   ├── .env                  # Port, MongoDB URI, JWT Secret
│   ├── package.json
│   └── server.js             # Main backend entry point
│
└── frontend/                 # React + Vite Modern SPA
    ├── src/
    │   ├── components/       # Navbar, AuthModal, ResumeUpload, AnalysisReport, Dashboard, LandingHero
    │   ├── context/          # AuthContext (JWT state management)
    │   ├── App.jsx           # Master application view switcher
    │   ├── index.css         # Glassmorphism design system & animations
    │   └── main.jsx
    ├── index.html
    ├── package.json
    └── vite.config.js
```

---

## 🚀 Quick Start Guide

### 1. Start the Backend Server (Port 5000)
```bash
cd backend
npm install
npm start
```
*The backend will run on `http://localhost:5000`.*

### 2. Start the Frontend Application (Port 5173)
```bash
cd frontend
npm install
npm run dev
```
*The frontend will run on `http://localhost:5173`.*

---

## 🍃 MongoDB Setup (Optional / Step-by-Step)

The application automatically connects to MongoDB if available, and includes a persistent local JSON store fallback if MongoDB is not running yet.

### Option A: Local MongoDB
1. Ensure MongoDB Community Server is installed and running on your machine (`mongodb://127.0.0.1:27017`).
2. The backend `.env` already points to `mongodb://127.0.0.1:27017/resume_synthesizer`.

### Option B: Free Cloud MongoDB Atlas
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a free cluster and copy your connection string (e.g. `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/resume_synthesizer?retryWrites=true&w=majority`).
3. Update `backend/.env`:
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/resume_synthesizer?retryWrites=true&w=majority
   ```
4. Restart the backend server.
