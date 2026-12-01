import { useEffect, useState } from 'react'; import { api } from '../api'; import Sidebar from '../components/Sidebar.jsx'; import { useAuth } from '../auth.jsx';
export default function Profile(){ const { user }=useAuth(); const [s,setS]=useState(null);
  useEffect(()=>{ api('/api/progress/stats').then(setS).catch(()=>{}); },[]);
  return <div className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-[240px_1fr] gap-6"><Sidebar/><div className="card p-6">
    <h1 className="text-2xl font-extrabold text-slate-900">Progress &amp; Profile</h1>
    <p className="text-slate-600 mt-3">Name: <b>{user?.name}</b></p><p className="text-slate-600">Email: <b>{user?.email}</b></p><p className="text-slate-600">Credits: <b>{user?.credits}</b></p>
    {s && <div className="grid grid-cols-2 gap-4 mt-5"><div className="card p-4"><p className="text-sm text-slate-500">Day streak</p><p className="text-2xl font-extrabold">{s.streak} days</p></div><div className="card p-4"><p className="text-sm text-slate-500">Notes generated</p><p className="text-2xl font-extrabold">{s.totalNotes}</p></div><div className="card p-4"><p className="text-sm text-slate-500">Topics revised</p><p className="text-2xl font-extrabold">{s.revisedCount}</p></div><div className="card p-4"><p className="text-sm text-slate-500">Completed (3+ revisions)</p><p className="text-2xl font-extrabold">{s.completedCount}</p></div></div>}
    <p className="text-sm text-slate-500 mt-5">How streak works: generate or revise on consecutive days to grow it. Miss a day and it resets to 1 on your next active day.</p>
  </div></div>;
}
