import { useState } from 'react'; import { Link, useNavigate } from 'react-router-dom'; import { useAuth } from '../auth.jsx';
export default function Login(){ const [email,setEmail]=useState('demo@notes.com'); const [password,setPassword]=useState('Demo@123'); const [err,setErr]=useState(''); const { login }=useAuth(); const nav=useNavigate();
  const submit=async e=>{ e.preventDefault(); setErr(''); try{ await login(email,password); nav('/dashboard'); }catch(er){ setErr(er.message); } };
  return <div className="max-w-md mx-auto px-4 py-14"><div className="card p-6"><h1 className="text-2xl font-extrabold text-slate-900">Login</h1><p className="text-sm text-slate-500 mt-1">Demo account is pre-filled — just click Login.</p>
  <form onSubmit={submit} className="mt-5 space-y-4"><div><label className="label">Email</label><input className="input" value={email} onChange={e=>setEmail(e.target.value)}/></div><div><label className="label">Password</label><input type="password" className="input" value={password} onChange={e=>setPassword(e.target.value)}/></div>{err&&<p className="alert-error">{err}</p>}<button className="btn-primary w-full">Login</button></form>
  <p className="text-sm text-slate-500 mt-4">No account? <Link to="/register" className="text-brand-600 font-semibold">Register free — 10 credits</Link></p></div></div>;
}
