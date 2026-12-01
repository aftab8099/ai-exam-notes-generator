import { useState } from 'react'; import { api } from '../api';
export default function ChatBox({ note, onAsked }){
  const [q,setQ]=useState(''); const [msgs,setMsgs]=useState(note.chat||[]); const [busy,setBusy]=useState(false); const [err,setErr]=useState('');
  const ask=async()=>{ if(!q.trim()) return; setBusy(true); setErr(''); try{ const d=await api(`/api/notes/${note._id}/chat`,{method:'POST',body:{question:q}}); setMsgs(d.chat); setQ(''); onAsked&&onAsked(); }catch(e){ setErr(e.message); } finally{ setBusy(false); } };
  return <div><p className="text-sm text-slate-500 mb-3">Ask anything about this note — answers come only from this note's content.</p>
    <div className="space-y-3 mb-4">{msgs.length===0 && <p className="text-sm text-slate-400">No questions yet. Try: "What is the definition?"</p>}
    {msgs.map((m,i)=><div key={i} className="card p-3"><p className="text-sm font-semibold text-slate-900">Q: {m.question}</p><p className="text-sm text-slate-600 whitespace-pre-line mt-1">A: {m.answer}</p></div>)}</div>
    <div className="flex gap-2"><input className="input" value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==='Enter'&&ask()} placeholder="Ask about this note..."/><button className="btn-primary" disabled={busy} onClick={ask}>{busy?'Asking...':'Ask'}</button></div>
    {err && <p className="alert-error mt-2">{err}</p>}</div>;
}
