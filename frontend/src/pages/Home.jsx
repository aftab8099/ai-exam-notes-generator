import { Link } from 'react-router-dom'; import { useAuth } from '../auth.jsx';
const NEW=[['Auto Quiz + Flashcards','Every note generates 5 MCQs with explanations and 6 flip flashcards — test yourself, don\'t just read.'],['Language + Exam Pattern','English / Hindi / Hinglish, Easy–Medium–Hard, and 5 or 10-mark answer style — output wording and length actually change.'],['Chat with your notes','Ask a question and get an answer grounded only in that note — no made-up facts from outside it.'],['Revision Planner + Streak','Spaced revision dates (+1 / +3 / +7 days), Mark as Revised, daily streak and due-for-revision list on your dashboard.']];
const OLD=['1-click AI exam notes (Gemini when a key is set, honest Demo AI otherwise)','Auto diagrams, graphs & charts','Revision Mode — short & crisp notes','Class-wise & subject-wise Important Questions','Credit system (10 free credits) + Stripe pricing','JWT login, History page, PDF download'];
export default function Home(){ const { user }=useAuth();
  return <div>
  <section className="bg-gradient-to-br from-brand-600 via-indigo-600 to-violet-600 text-white"><div className="max-w-6xl mx-auto px-4 py-16 sm:py-20">
    <span className="badge bg-white/15 text-white ring-white/20">MERN SaaS • Demo AI included — add a Gemini key for real AI</span>
    <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mt-4 max-w-2xl">Exam notes in one click. Revision that actually sticks.</h1>
    <p className="text-indigo-100 mt-4 max-w-xl">Generate structured, exam-oriented notes with diagrams, charts, important questions — then quiz yourself, chat with the note, and revise on schedule.</p>
    <div className="flex gap-3 mt-6"><Link to={user?'/generate':'/register'} className="bg-white text-brand-700 font-semibold px-5 py-2.5 rounded-xl">Generate notes free</Link><Link to="/pricing" className="border border-white/40 text-white font-semibold px-5 py-2.5 rounded-xl">See pricing</Link></div>
    <p className="text-indigo-200 text-sm mt-4">New users get 10 free credits • 1 credit per note • Demo login: demo@notes.com / Demo@123</p></div></section>
  <section className="max-w-6xl mx-auto px-4 py-12"><h2 className="section-title">New in this version</h2><p className="text-slate-500 mt-1">These were not in the video's original project.</p>
    <div className="grid sm:grid-cols-2 gap-4 mt-6">{NEW.map(([t,d])=><div key={t} className="card card-hover p-5"><h3 className="font-bold text-slate-900">{t}</h3><p className="text-sm text-slate-600 mt-1">{d}</p></div>)}</div></section>
  <section className="max-w-6xl mx-auto px-4 pb-12"><h2 className="section-title">Also included (from the video)</h2>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-6">{OLD.map(t=><div key={t} className="card p-4 text-sm text-slate-700">{t}</div>)}</div></section>
  </div>;
}
