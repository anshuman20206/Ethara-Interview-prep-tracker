# Interview Prep Tracker with Resume Analyzer

Full-stack app to help users prepare for interviews by tracking topics, practicing questions, and analyzing resume text using rule-based checks.

## Tech Stack
- Frontend: React (Vite), Axios, Tailwind CSS
- Backend: Java 17, Spring Boot, Spring Data JPA
- Database: MySQL

## Project Structure
- `frontend` - React app
- `backend` - Spring Boot REST API

## Backend Setup
Default mode uses in-memory H2 DB for quick local startup (no MySQL setup needed).

### Option A: Quick Local Run (default `dev` profile)
- `cd backend`
- `mvn spring-boot:run`

### Option B: MySQL Run (`mysql` profile)
1. Create MySQL database (or let `createDatabaseIfNotExist=true` create it):
   - `interview_prep`
2. Create `backend/.env` from `backend/.env.example` and set:
   - `MYSQL_URL`
   - `MYSQL_USERNAME`
   - `MYSQL_PASSWORD`
3. Start with one command:
   - `cd backend`
   - `.\run-mysql.ps1`

You can still run directly with Maven:
- `mvn spring-boot:run -Dspring-boot.run.profiles=mysql`

Backend runs on `http://localhost:8080`.

## Frontend Setup
1. Install dependencies:
   - `cd frontend`
   - `npm install`
2. Optional API base URL:
   - Create `.env` in `frontend`:
   - `VITE_API_BASE_URL=http://localhost:8080/api`
3. Run app:
   - `npm run dev`

Frontend runs on `http://localhost:5173`.

## API Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Topics
- `GET /api/topics?userId={userId}`
- `POST /api/topics`
- `PUT /api/topics/{id}`
- `DELETE /api/topics/{id}?userId={userId}`

### Questions
- `GET /api/questions?userId={userId}`
- `POST /api/questions`
- `PUT /api/questions/{id}`
- `DELETE /api/questions/{id}?userId={userId}`

### Resume Analyzer
- `POST /api/resume/analyze`

## Resume Analyzer Rules
- Resume word count below 300 -> suggestion for longer content
- Missing "skills" section -> add skills section
- Missing "project" keyword -> add at least 2 projects
- Missing technical keywords (Java, SQL, React, Spring, JavaScript, Python) -> add technical skills
- Missing experience/internship context -> add measurable impact details

## Deployment Notes
- Frontend: Vercel or Netlify
- Backend: Render or Railway
- DB: Railway MySQL or hosted MySQL
- Backend env var for CORS:
  - `CORS_ALLOWED_ORIGINS=http://localhost:5173,https://<your-vercel-domain>`
