import { useState } from 'react'; import { api } from '../api';
export default function QuizCard({ note }){
  const [answers,setAnswers]=useState({}); const [result,setResult]=useState(null); const [err,setErr]=useState('');
  const submit=async()=>{ setErr(''); if(Object.keys(answers).length<note.quiz.length){ setErr('Please answer all 5 questions first.'); return; } try{ setResult(await api(`/api/notes/${note._id}/quiz/submit`,{method:'POST',body:{answers:note.quiz.map((q,i)=>answers[i])}})); }catch(e){ setErr(e.message); } };
  if(!note.quiz?.length) return <p className="text-slate-500 text-sm">No quiz for this note.</p>;
  return <div className="space-y-4">{result && <div className="alert-success font-semibold">Score: {result.score} / {result.total} {result.score===result.total?'— perfect!':result.score>=3?'— good, revise the ones you missed.':'— revise this note again.'}</div>}
    {note.quiz.map((q,i)=><div key={i} className="card p-4"><p className="font-semibold text-slate-900 text-sm">Q{i+1}. {q.question}</p>
      <div className="mt-2 space-y-1.5">{q.options.map((o,oi)=>{ const r=result?.results?.[i]; const cls=r?(oi===r.correctAnswer?'bg-emerald-50 border-emerald-300':oi===r.yourAnswer?'bg-red-50 border-red-300':'bg-white'):'bg-white'; return <label key={oi} className={`flex gap-2 items-start border rounded-xl px-3 py-2 text-sm cursor-pointer ${cls}`}><input type="radio" name={`q${i}`} checked={answers[i]===oi} onChange={()=>setAnswers({...answers,[i]:oi})} disabled={!!result}/><span>{o}</span></label>; })}</div>
      {result?.results?.[i] && <p className="text-xs text-slate-500 mt-2">Explanation: {result.results[i].explanation}</p>}
    </div>)}
    {err && <p className="alert-error">{err}</p>}
    {!result && <button className="btn-primary" onClick={submit}>Submit quiz</button>}
    {result && <button className="btn-ghost" onClick={()=>{setResult(null); setAnswers({});}}>Retake quiz</button>}
  </div>;
}
