export default function DiagramView({ diagram }){
  if(!diagram || !diagram.nodes?.length) return null;
  return <div className="card p-5"><h3 className="font-bold text-slate-900 mb-3">{diagram.title||'Diagram'}</h3>
    <div className="flex flex-col items-center gap-0">{diagram.nodes.map((n,i)=><div key={i} className="flex flex-col items-center w-full">
      <div className="bg-brand-50 border border-brand-200 text-brand-800 text-sm font-medium rounded-xl px-4 py-2.5 w-full text-center">{n}</div>
      {i<diagram.nodes.length-1 && <div className="w-px h-5 bg-brand-300" aria-hidden="true"/>}
    </div>)}</div>
    <p className="text-xs text-slate-400 mt-3">Auto-generated flowchart from the note — redraw it labelled in your answer sheet.</p></div>;
}
