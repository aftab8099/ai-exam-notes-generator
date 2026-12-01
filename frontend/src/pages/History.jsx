import { useEffect, useState } from 'react'; import { Link } from 'react-router-dom'; import { api } from '../api'; import Sidebar from '../components/Sidebar.jsx';
export default function History(){ const [notes,setNotes]=useState([]); const [err,setErr]=useState('');
  const load=()=>api('/api/notes').then(setNotes).catch(e=>setErr(e.message)); useEffect(load,[]);
  const del=async id=>{ if(!confirm('Delete this note?')) return; await api(`/api/notes/${id}`,{method:'DELETE'}); load(); };
  return <div className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-[240px_1fr] gap-6"><Sidebar/><div>
    <h1 className="section-title">My Notes / History</h1><p className="text-slate-500 mt-1">{notes.length} note(s) generated.</p>
    {err&&<p className="alert-error mt-4">{err}</p>}
    <div className="grid sm:grid-cols-2 gap-4 mt-6">{notes.map(n=><div key={n._id} className="card card-hover p-5"><div className="flex justify-between gap-2"><Link to={`/notes/${n._id}`} className="font-bold text-slate-900">{n.topic}</Link><span className={`badge ${n.aiMode==='gemini'?'badge-green':'badge-amber'}`}>{n.aiMode==='gemini'?'Gemini':'Demo AI'}</span></div><p className="text-sm text-slate-500 mt-1">{n.subject} • {n.classLevel} • {n.difficulty} • {n.marks} marks</p><p className="text-xs text-slate-400 mt-2">Created {new Date(n.createdAt).toLocaleString()} • Revised {n.revisionCount}x • Next revision {n.nextRevisionAt?new Date(n.nextRevisionAt).toLocaleDateString():'—'}</p><div className="flex gap-2 mt-3"><Link to={`/notes/${n._id}`} className="btn-ghost text-sm">Open</Link><button className="btn-danger" onClick={()=>del(n._id)}>Delete</button></div></div>)}</div>
    {notes.length===0 && <p className="text-slate-500 mt-6">No notes yet. <Link to="/generate" className="text-brand-600 font-semibold">Generate your first note</Link>.</p>}
  </div></div>;
}
