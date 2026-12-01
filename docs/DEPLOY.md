# Deploy — AI Exam Notes Generator (Render + Atlas + Vercel)

Same pattern as Smart Job Portal.

## 1. Database — MongoDB Atlas (free M0)
1. Create a free cluster, database user, and allow network access `0.0.0.0/0` (or your Render IP range).
2. Copy the connection string: `mongodb+srv://<user>:<pass>@<cluster>/ai-exam-notes`.

## 2. Backend — Render (free)
1. Push this repo to GitHub, then Render → New → Web Service → pick the repo. `render.yaml` is included as a Blueprint alternative.
2. Build command: `cd backend && npm install` — Start command: `cd backend && npm start`.
3. Environment variables: `MONGODB_URI` (Atlas string), `JWT_SECRET` (long random string), `GEMINI_API_KEY` (optional — leave empty for Demo AI), `FRONTEND_URL` (your Vercel URL, set after step 3), `PORT` (Render sets it; code defaults to 5000).
4. First run seeds `demo@notes.com / Demo@123` with 2 sample notes. Verify: `<render-url>/api/health` returns `{"status":"ok", ...}`.

## 3. Frontend — Vercel (free)
1. Vercel → Add New Project → import the same repo, root directory `frontend`.
2. Environment variable: `VITE_API_URL` = your Render backend URL (e.g. `https://ai-exam-notes-api.onrender.com`).
3. Deploy. `frontend/vercel.json` handles SPA rewrites.

## 4. Finish
1. Back in Render, set `FRONTEND_URL` to the Vercel URL and redeploy the backend (CORS).
2. Test: register a new account (10 free credits), generate a note, open Quiz / Flashcards / Chat tabs, click Mark as Revised, and try Demo checkout on Pricing.
3. Free-tier notes: Render sleeps after inactivity (first load can take ~50s); Atlas M0 is free; no real email/SMTP is configured.
