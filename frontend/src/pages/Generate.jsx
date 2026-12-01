import { useState } from 'react'; import { useNavigate } from 'react-router-dom'; import { api } from '../api'; import Sidebar from '../components/Sidebar.jsx'; import { useAuth } from '../auth.jsx';
export default function Generate(){ const nav=useNavigate(); const { refresh }=useAuth();
  const [f,setF]=useState({ topic:'', subject:'Science', classLevel:'Class 10', language:'en', difficulty:'Medium', marks:5, examType:'Board Exam' });
  const [busy,setBusy]=useState(false); const [err,setErr]=useState('');
  const set=(k,v)=>setF({...f,[k]:v});
  const submit=async e=>{ e.preventDefault(); setBusy(true); setErr(''); try{ const n=await api('/api/notes/generate',{method:'POST',body:f}); await refresh(); nav(`/notes/${n._id}`); }catch(er){ setErr(er.message); } finally{ setBusy(false); } };
  return <div className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-[240px_1fr] gap-6"><Sidebar/><div className="card p-6">
    <h1 className="text-2xl font-extrabold text-slate-900">Generate exam notes</h1><p className="text-sm text-slate-500 mt-1">1 credit per note. Language, difficulty and marks change the output.</p>
    <form onSubmit={submit} className="mt-5 grid sm:grid-cols-2 gap-4">
      <div className="sm:col-span-2"><label className="label">Topic *</label><input className="input" value={f.topic} onChange={e=>set('topic',e.target.value)} placeholder="e.g. Photosynthesis"/></div>
      <div><label className="label">Subject *</label><input className="input" value={f.subject} onChange={e=>set('subject',e.target.value)}/></div>
      <div><label className="label">Class / Level</label><select className="input" value={f.classLevel} onChange={e=>set('classLevel',e.target.value)}>{['Class 8','Class 9','Class 10','Class 11','Class 12','B.Tech 1st Year','B.Tech 2nd Year','B.Tech 3rd Year','B.Tech 4th Year'].map(c=><option key={c}>{c}</option>)}</select></div>
      <div><label className="label">Language (new)</label><select className="input" value={f.language} onChange={e=>set('language',e.target.value)}><option value="en">English</option><option value="hi">Hindi</option><option value="hinglish">Hinglish</option></select></div>
      <div><label className="label">Difficulty (new)</label><select className="input" value={f.difficulty} onChange={e=>set('difficulty',e.target.value)}><option>Easy</option><option>Medium</option><option>Hard</option></select></div>
      <div><label className="label">Marks / answer style (new)</label><select className="input" value={f.marks} onChange={e=>set('marks',Number(e.target.value))}><option value={2}>2 marks — short</option><option value={5}>5 marks — standard</option><option value={10}>10 marks — detailed</option></select></div>
      <div><label className="label">Exam type</label><select className="input" value={f.examType} onChange={e=>set('examType',e.target.value)}><option>Board Exam</option><option>University Exam</option><option>Competitive Exam</option><option>Unit Test</option></select></div>
      {err&&<p className="alert-error sm:col-span-2">{err}</p>}
      <div className="sm:col-span-2"><button className="btn-primary" disabled={busy}>{busy?'Generating... (1 credit)':'Generate notes — 1 credit'}</button></div>
    </form></div></div>;
}
