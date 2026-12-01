export default function ChartView({ chart }){
  if(!chart || !chart.labels?.length) return null;
  const max = Math.max(...chart.values, 1);
  return <div className="card p-5"><h3 className="font-bold text-slate-900 mb-1">{chart.title}</h3><p className="text-xs text-slate-400 mb-4">Illustrative weightage generated with the note.</p>
    <div className="space-y-3">{chart.labels.map((l,i)=><div key={i}><div className="flex justify-between text-sm mb-1"><span className="text-slate-700">{l}</span><span className="font-semibold text-slate-900">{chart.values[i]}%</span></div><div className="h-3 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-r from-brand-500 to-indigo-400 rounded-full" style={{width:`${chart.values[i]/max*100}%`}}/></div></div>)}</div></div>;
}
