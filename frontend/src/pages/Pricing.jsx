import { useEffect, useState } from 'react'; import { api } from '../api'; import { useAuth } from '../auth.jsx';
export default function Pricing(){ const [plans,setPlans]=useState([]); const [msg,setMsg]=useState(''); const [err,setErr]=useState(''); const { user, refresh }=useAuth();
  useEffect(()=>{ api('/api/billing/plans').then(d=>setPlans(d.plans)).catch(e=>setErr(e.message)); },[]);
  const buy=async id=>{ setMsg(''); setErr(''); try{ const d=await api('/api/billing/checkout-demo',{method:'POST',body:{plan:id}}); setMsg(d.message); await refresh(); }catch(e){ setErr(e.message); } };
  return <div className="max-w-6xl mx-auto px-4 py-10"><h1 className="section-title">Pricing</h1><p className="text-slate-500 mt-1">Demo checkout only — no real payment is taken. Stripe is not connected.</p>
    {msg&&<p className="alert-success mt-4">{msg}</p>}{err&&<p className="alert-error mt-4">{err}</p>}
    <div className="grid sm:grid-cols-3 gap-4 mt-6">{plans.map(p=><div key={p.id} className="card card-hover p-6"><h2 className="font-bold text-xl text-slate-900">{p.name}</h2><p className="text-3xl font-extrabold text-slate-900 mt-2">₹{p.price}<span className="text-sm font-normal text-slate-500"> / {p.credits} credits</span></p><ul className="mt-3 space-y-1.5 text-sm text-slate-600">{p.features.map(f=><li key={f}>• {f}</li>)}</ul>{user?(p.id==='free'?<p className="btn-ghost mt-4 text-center">Included on signup</p>:<button className="btn-primary w-full mt-4" onClick={()=>buy(p.id)}>Demo checkout — get {p.credits} credits</button>):<p className="text-sm text-slate-500 mt-4">Login to buy (demo).</p>}</div>)}</div>
    <p className="text-sm text-slate-500 mt-6">Your credits: <b>{user?user.credits:'— (login to see)'}</b></p></div>;
}
