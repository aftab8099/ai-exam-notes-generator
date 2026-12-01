import { Link, useLocation } from 'react-router-dom';
const items=[['/dashboard','Dashboard'],['/generate','Generate Notes'],['/history','My Notes / History'],['/pricing','Pricing & Credits'],['/profile','Progress & Profile']];
export default function Sidebar(){ const loc=useLocation(); return <aside className="card p-3 h-fit sticky top-24">
  {items.map(([to,label])=><Link key={to} to={to} className={`block px-3 py-2.5 rounded-xl text-sm font-medium mb-1 ${loc.pathname===to?'bg-brand-50 text-brand-700':'text-slate-600 hover:bg-slate-50'}`}>{label}</Link>)}
  <p className="text-xs text-slate-400 px-3 pt-3">Demo AI badge shows when no Gemini key is set on the server.</p></aside>; }
