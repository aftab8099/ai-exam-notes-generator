# AI Exam Notes Generator — MERN SaaS

Original implementation inspired by the YouTube video "I Built an AI Exam Notes Generator | Diagrams, Charts, Revision Mode | MERN + Stripe". **No paid source code was bought, downloaded or copied** — this codebase was written from scratch from the video's public description.

Generate exam-oriented notes in one click, then quiz yourself, chat with the note, and revise on a spaced schedule.

## What the video had BEFORE (original features — included here)
- 1-click AI exam notes generation (topic + subject + class + exam type)
- Auto diagrams, graphs & charts (SVG-style flowchart + bar chart, generated with the note)
- Revision Mode (short & crisp version of the notes)
- Class-wise & subject-wise Important Questions
- Credit-based usage (10 free credits on signup, 1 credit per note)
- Stripe pricing page — **here: demo checkout only, no real payment**
- JWT authentication (register / login), protected routes
- History page (past notes), Sidebar, Download PDF / Print
- MERN: MongoDB + Express + React (Vite) + Node, Tailwind CSS, deployed on Render

## What I added NEW (not in the video)
1. **Auto Quiz + Flashcards** — every note generates 5 MCQs (with correct answer + explanation) and 6 flashcards. Quiz page scores you; flashcards flip on click.
2. **Language toggle + exam pattern** — English / Hindi / Hinglish, difficulty Easy / Medium / Hard, and marks (2 / 5 / 10). Output wording, headings and length actually change with these options.
3. **Chat with your notes** — ask a question about a note; the answer is grounded only in that note's content (keyword/section search in demo mode; Gemini if a key is set). Q&A is saved on the note.
4. **Revision planner + progress tracker** — each note gets spaced next-revision dates (+1 / +3 / +7 days), a Mark as Revised button, and a Dashboard with day streak, topics completed, notes count, credits left and a due-for-revision list.
5. **Free demo credits + honest demo AI** — if `GEMINI_API_KEY` is set, the backend calls Gemini 1.5-flash; if not, a deterministic template generator builds genuinely structured notes. The UI shows `Demo AI — add GEMINI_API_KEY for real Gemini` and the API returns `aiMode: 'gemini' | 'demo'`. Demo output is never claimed to be Gemini.

## Demo accounts (seeded on first run)
| Email | Password | Credits |
|---|---|---|
| demo@notes.com | Demo@123 | 10 |

Seeded sample notes: Photosynthesis (Class 10 Science) and DBMS Normalization (B.Tech 2nd Year).

## Run locally
Prerequisites: Node.js 20+, MongoDB (local `mongod` or free Atlas cluster).
```bash
# Backend
cd backend && cp .env.example .env   # set MONGODB_URI + JWT_SECRET; GEMINI_API_KEY optional
npm install && npm start             # http://localhost:5000 (seeds demo user + 2 notes on first run)
# Frontend (new terminal)
cd frontend && npm install && npm run dev   # http://localhost:5173 (proxies /api to :5000)
```
Deploy (free, permanent link): Render + Atlas + Vercel — see [docs/DEPLOY.md](docs/DEPLOY.md). `render.yaml` and `frontend/vercel.json` are in the repo.

## API endpoints
| Method | Endpoint | Auth |
|---|---|---|
| POST | /api/auth/register | public |
| POST | /api/auth/login | public |
| GET | /api/auth/me | logged-in |
| POST | /api/notes/generate | logged-in (1 credit) |
| GET | /api/notes | logged-in (history) |
| GET / DELETE | /api/notes/:id | owner |
| POST | /api/notes/:id/revise | owner |
| POST | /api/notes/:id/chat | owner |
| POST | /api/notes/:id/quiz/submit | owner |
| GET | /api/notes/:id/pdf | owner (pdfkit) |
| GET | /api/billing/plans | public |
| POST | /api/billing/checkout-demo | logged-in |
| GET | /api/progress/stats | logged-in |

## DB schema
- **User:** name, email (unique), password (bcrypt, `select:false`), credits (default 10), streak, lastActiveDate, totalNotes
- **Note:** user ref, topic, subject, classLevel, language, difficulty, marks, examType, aiMode, content {summary, sections[{heading, points[]}], diagram{type, title, nodes[]}, chart{title, labels, values}}, revisionContent, importantQuestions[], quiz[], flashcards[], chat[{question, answer}], status, nextRevisionAt, revisionCount
- **Transaction:** user ref, plan, creditsAdded, amount, mode ('demo')

## Tests
```bash
cd backend && npm test   # Jest + Supertest + MongoDB Memory Server — 8 tests
```

## Honest limitations
- **Demo AI when no Gemini key:** notes are template-generated (structured, topic-specific, but not LLM-written). Set `GEMINI_API_KEY` for real Gemini 1.5-flash output.
- **Stripe is demo only:** checkout-demo just adds credits and records a Transaction with `mode: 'demo'`. No real payment, no Stripe keys.
- **No Google OAuth:** auth is JWT email/password only. Google login can be added later with OAuth keys.
- Seeded notes are demo data, not live content. Change `JWT_SECRET` in production; never commit a real `.env`.
