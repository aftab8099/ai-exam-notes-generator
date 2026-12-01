import { useState } from 'react';
export default function FlashcardDeck({ cards }){
  const [idx,setIdx]=useState(0); const [flip,setFlip]=useState(false);
  if(!cards?.length) return <p className="text-slate-500 text-sm">No flashcards for this note.</p>;
  const c=cards[idx];
  return <div><div onClick={()=>setFlip(!flip)} className="card p-8 min-h-[180px] flex items-center justify-center text-center cursor-pointer card-hover select-none">
    <div><p className="text-xs font-semibold text-brand-600 uppercase tracking-wide mb-2">{flip?'Answer':'Question'} — click to flip</p><p className="text-lg font-semibold text-slate-900">{flip?c.back:c.front}</p></div></div>
    <div className="flex items-center justify-between mt-3"><button className="btn-ghost" disabled={idx===0} onClick={()=>{setIdx(idx-1); setFlip(false);}}>Previous</button><span className="text-sm text-slate-500">{idx+1} / {cards.length}</span><button className="btn-ghost" disabled={idx===cards.length-1} onClick={()=>{setIdx(idx+1); setFlip(false);}}>Next</button></div></div>;
}
