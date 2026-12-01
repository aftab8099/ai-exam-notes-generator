import { useEffect, useState } from 'react'; import { useParams, Link } from 'react-router-dom'; import { api, downloadPdf } from '../api'; import DiagramView from '../components/DiagramView.jsx'; import ChartView from '../components/ChartView.jsx'; import QuizCard from '../components/QuizCard.jsx'; import FlashcardDeck from '../components/FlashcardDeck.jsx'; import ChatBox from '../components/ChatBox.jsx';
export default function NoteDetail(){
  const { id }=useParams(); const [n,setN]=useState(null); const [err,setErr]=useState(''); const [tab,setTab]=useState('notes'); const [rev,setRev]=useState(false);
  const load=()=>api(`/api/notes/${id}`).then(setN).catch(e=>setErr(e.message));
  useEffect(()=>{ load(); },[id]);
  if(err) return <div className="max-w-4xl mx-auto px-4 py-10"><p className="alert-error">{err}</p><Link to="/history" className="text-brand-600">Back to History</Link></div>;
  if(!n) return <div className="max-w-4xl mx-auto px-4 py-10 text-slate-500">Loading note...</div>;
  const tabs=[['notes','Notes'],['revision','Revision Mode'],['quiz','Quiz (5)'],['flashcards','Flashcards (6)'],['chat','Chat with note']];
  return <div className="max-w-4xl mx-auto px-4 py-8">
    <Link to="/history" className="text-sm text-brand-600 font-semibold">← Back to History</Link>
    <div className="flex flex-wrap items-start justify-between gap-3 mt-3"><div><h1 className="text-3xl font-extrabold text-slate-900">{n.topic}</h1><p className="text-slate-500 text-sm mt-1">{n.subject} • {n.classLevel} • {n.examType} • {n.difficulty} • {n.marks} marks • {n.language==='hi'?'Hindi':n.language==='hinglish'?'Hinglish':'English'}</p></div>
    <span className={`badge ${n.aiMode==='gemini'?'badge-green':'badge-amber'}`}>{n.aiMode==='gemini'?'Gemini AI':'Demo AI — add GEMINI_API_KEY for real Gemini'}</span></div>
    <div className="flex flex-wrap gap-2 mt-4"><button className="btn-primary" onClick={()=>downloadPdf(n._id)}>Download PDF</button><button className="btn-ghost" onClick={()=>window.print()}>Print</button><button className="btn-success" onClick={async()=>{ await api(`/api/notes/${n._id}/revise`,{method:'POST'}); load(); }}>Mark as Revised ({n.revisionCount}x)</button><span className="badge badge-slate self-center">Next revision: {n.nextRevisionAt?new Date(n.nextRevisionAt).toLocaleDateString():'—'}</span></div>
    <div className="flex flex-wrap gap-2 mt-6">{tabs.map(([k,l])=><button key={k} onClick={()=>setTab(k)} className={`px-4 py-2 rounded-xl text-sm font-semibold border ${tab===k?'bg-brand-600 text-white border-brand-600':'bg-white text-slate-700 border-slate-200'}`}>{l}</button>)}</div>
    <div className="mt-6">
    {tab==='notes' && <div className="space-y-4"><div className="card p-5"><h2 className="font-bold text-slate-900">Summary</h2><p className="text-slate-700 text-sm mt-2 leading-relaxed">{n.content.summary}</p></div>
      {(n.content.sections||[]).map((s,i)=><div key={i} className="card p-5"><h2 className="font-bold text-slate-900">{s.heading}</h2><ul className="list-disc pl-5 mt-2 space-y-1.5 text-sm text-slate-700">{(s.points||[]).map((p,j)=><li key={j}>{p}</li>)}</ul></div>)}
      <DiagramView diagram={n.content.diagram}/><ChartView chart={n.content.chart}/>
      <div className="card p-5"><h2 className="font-bold text-slate-900">Important Questions</h2><ol className="list-decimal pl-5 mt-2 space-y-1.5 text-sm text-slate-700">{(n.importantQuestions||[]).map((q,i)=><li key={i}>{q.question} <span className="text-slate-400">({q.marks} marks)</span></li>)}</ol></div></div>}
    {tab==='revision' && <div className="card p-5"><h2 className="font-bold text-slate-900">Revision — Short &amp; Crisp</h2><p className="text-slate-700 text-sm mt-2">{n.revisionContent?.summary}</p><ul className="list-disc pl-5 mt-3 space-y-1.5 text-sm text-slate-700">{(n.revisionContent?.points||[]).map((p,i)=><li key={i}>{p}</li>)}</ul></div>}
    {tab==='quiz' && <QuizCard note={n}/>}
    {tab==='flashcards' && <FlashcardDeck cards={n.flashcards}/>}
    {tab==='chat' && <ChatBox note={n} onAsked={load}/>}
    </div></div>;
}
