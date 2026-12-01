import { useEffect, useState } from 'react'; import { Link } from 'react-router-dom'; import { api } from '../api'; import Sidebar from '../components/Sidebar.jsx'; import { useAuth } from '../auth.jsx';
export default function Dashboard(){ const [s,setS]=useState(null); const [err,setErr]=useState(''); const { user }=useAuth();
  useEffect(()=>{ api('/api/progress/stats').then(setS).catch(e=>setErr(e.message)); },[]);
  if(err) return <div className="max-w-6xl mx-auto px-4 py-10"><p className="alert-error">{err}</p></div>;
  if(!s) return <div className="max-w-6xl mx-auto px-4 py-10 text-slate-500">Loading dashboard...</div>;
  const cards=[['Credits left',s.credits],['Day streak',s.streak],['Notes generated',s.totalNotes],['Topics revised',s.revisedCount]];
  return <div className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-[240px_1fr] gap-6"><Sidebar/><div>
    <h1 className="section-title">Welcome, {user?.name}</h1><p className="text-slate-500 mt-1">Your revision plan for today.</p>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">{cards.map(([l,v])=><div key={l} className="card p-4"><p className="text-sm text-slate-500">{l}</p><p className="text-3xl font-extrabold text-slate-900 mt-1">{v}</p></div>)}</div>
    <div className="card p-5 mt-6"><h2 className="font-bold text-slate-900">Due for revision (next 3 days)</h2>{s.dueForRevision.length===0?<p className="text-sm text-slate-500 mt-2">Nothing due — generate a note to start your plan.</p>:<ul className="mt-3 space-y-2">{s.dueForRevision.map(d=><li key={d.id} className="flex justify-between items-center border rounded-xl px-3 py-2 text-sm"><span><b>{d.topic}</b> <span className="text-slate-500">• {d.subject} • revised {d.revisionCount}x</span></span><span className="text-slate-500">due {new Date(d.nextRevisionAt).toLocaleDateString()}</span><Link to={`/notes/${d.id}`} className="text-brand-600 font-semibold">Open</Link></li>)}</ul>}</div>
    <div className="card p-5 mt-6"><h2 className="font-bold text-slate-900">Recent notes</h2>{s.recentNotes.length===0?<p className="text-sm text-slate-500 mt-2">No notes yet.</p>:<ul className="mt-3 space-y-2">{s.recentNotes.map(n=><li key={n.id} className="flex justify-between text-sm border rounded-xl px-3 py-2"><Link to={`/notes/${n.id}`} className="font-semibold text-slate-900">{n.topic}</Link><span className="text-slate-500">{n.subject} • {n.aiMode==='gemini'?'Gemini':'Demo AI'}</span></li>)}</ul>}<Link to="/generate" className="btn-primary mt-4">Generate a new note</Link></div>
  </div></div>;
}
