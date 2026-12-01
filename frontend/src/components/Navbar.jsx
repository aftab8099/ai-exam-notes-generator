import { Link, useNavigate } from 'react-router-dom'; import { useAuth } from '../auth.jsx';
export default function Navbar(){
  const { user, logout } = useAuth(); const nav = useNavigate();
  return <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-slate-200">
    <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
      <Link to="/" className="font-extrabold text-lg text-slate-900">AI <span className="text-brand-600">Exam Notes</span></Link>
      <nav className="hidden md:flex gap-5 text-sm font-medium text-slate-600">
        <Link to="/generate" className="hover:text-brand-600">Generate</Link>
        <Link to="/history" className="hover:text-brand-600">History</Link>
        <Link to="/pricing" className="hover:text-brand-600">Pricing</Link>
        {user && <Link to="/dashboard" className="hover:text-brand-600">Dashboard</Link>}
      </nav>
      <div className="flex items-center gap-2">
        {user ? (<><span className="badge badge-indigo">{user.credits} credits</span><span className="hidden sm:inline text-sm text-slate-600">{user.name}</span><button className="btn-ghost" onClick={()=>{logout(); nav('/');}}>Logout</button></>) : (<><Link to="/login" className="btn-ghost">Login</Link><Link to="/register" className="btn-primary">Sign up free</Link></>)}
      </div>
    </div></header>;
}
