# Moodly

A calm, two‑sided web app for daily emotional check‑ins. Elders share a simple selfie once a day, and caregivers see trend insights, stability signals, and gentle alerts based on patterns over time.

---

## At A Glance

**Purpose**: Surface emotional patterns without diagnosis.

**Audience**: Elders who want low‑effort check‑ins and caregivers who want gentle trend awareness.

**Core loop**: Daily selfie → AI signal → trend metrics → caregiver view.

---

## Experience Overview

**Elder flow**
- Capture or upload a selfie for a daily check‑in
- Receive a gentle summary, suggested activities, and trend metrics
- Download a PDF well‑being report

**Caregiver flow**
- Generate a time‑limited link code
- Review a dashboard of recent check‑ins, trends, and stability
- Get a soft alert when recent emotions skew negative

---

## Key Features

- AI emotion detection using a Python pipeline
- Baseline‑aware trend alerts with cooldown
- Daily check‑in streak tracking (local)
- Metrics: trend score, stability score, baseline delta, volatility
- Caregiver link codes that expire after 15 minutes
- PDF report generation with charts and guidance

---

## Architecture

**Frontend (Vite + React)**
- Role‑based routing for elder and caregiver dashboards
- Auth context and guarded routes
- Recharts‑based trend visualizations

**Backend (Node + Express)**
- JWT auth and role middleware
- MongoDB storage for users and emotion entries
- Upload pipeline that calls a Python emotion model
- Report endpoint renders a PDF via Puppeteer

**AI Layer (Python)**
- Uses `fer` with MTCNN for emotion detection
- Maps raw emotion labels to positive/neutral/negative categories

---

## Tech Stack

**Frontend**: React 19, React Router, Recharts, Tailwind CSS, Vite

**Backend**: Express, Mongoose, JWT, Multer, Puppeteer

**AI**: Python, FER, OpenCV

**Database**: MongoDB

---

## Local Setup

**1) Install frontend dependencies**
```bash
cd frontend
npm install
```

**2) Install backend dependencies**
```bash
cd ../backend
npm install
```

**3) Configure environment variables**
Create a `.env` file in `backend/` with:
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret
```

**4) Python environment**
The backend expects a Python environment at `backend/python/venv/`.
If you recreate it, install the packages needed by `backend/python/emotional_model.py`:
- `fer`
- `opencv-python`

**5) Start the servers**
```bash
# backend
cd backend
npm start

# frontend (new terminal)
cd frontend
npm run dev
```

---

## Port Notes

The backend binds to a random port with `app.listen(0)`.
The frontend API base URL is hard‑coded in `frontend/src/config/api.js` as `http://localhost:55697/api`.
Update the frontend after startup to match the port the backend prints.

---

## API Endpoints

**Auth**
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

**Elder**
- `POST /api/upload-selfie` (image upload)
- `POST /api/link/accept` (link to caregiver)
- `GET /api/elder/report` (PDF download)

**Caregiver**
- `POST /api/link/generate` (invite code)
- `GET /api/caregiver/dashboard` (entries + alert)

---

## Data Model Highlights

**User**
- `role`: `elder` or `caregiver`
- `linkedCaregiverId` / `linkedElderId`
- `linkCode` with expiration

**EmotionEntry**
- `rawEmotion`, `category`, `confidence`, `createdAt`
- `alertSent` flag for cooldown logic

---

## Notes On Ethics

Moodly reflects visible facial expressions only. It does not diagnose mood or mental health. The UI and report copy reinforce this by design.

---

## Repo Hygiene

Before publishing, make sure the following do not enter Git:
- `.env` files
- `node_modules/`
- `backend/uploads/`
- `backend/python/venv/`

---

## Project Structure

- `frontend/` React app and UI
- `backend/` API, database models, services
- `backend/python/` AI emotion detection
