import { Routes, Route, Navigate } from 'react-router-dom'; import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx'; import Login from './pages/Login.jsx'; import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx'; import Generate from './pages/Generate.jsx'; import NoteDetail from './pages/NoteDetail.jsx';
import History from './pages/History.jsx'; import Pricing from './pages/Pricing.jsx'; import Profile from './pages/Profile.jsx';
import { useAuth } from './auth.jsx';
function Guard({ children }){ const { user, loading }=useAuth(); if(loading) return <div className="max-w-6xl mx-auto px-4 py-10 text-slate-500">Loading...</div>; if(!user) return <Navigate to="/login"/>; return children; }
export default function App(){ return <div className="min-h-screen bg-slate-50"><Navbar/>
  <Routes>
    <Route path="/" element={<Home/>}/><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/><Route path="/pricing" element={<Pricing/>}/>
    <Route path="/dashboard" element={<Guard><Dashboard/></Guard>}/><Route path="/generate" element={<Guard><Generate/></Guard>}/>
    <Route path="/notes/:id" element={<Guard><NoteDetail/></Guard>}/><Route path="/history" element={<Guard><History/></Guard>}/><Route path="/profile" element={<Guard><Profile/></Guard>}/>
    <Route path="*" element={<Navigate to="/"/>}/>
  </Routes>
  <footer className="border-t border-slate-200 bg-white mt-16"><div className="max-w-6xl mx-auto px-4 py-6 flex flex-col sm:flex-row gap-2 items-center justify-between text-sm text-slate-500"><span><span className="font-bold text-slate-700">AI Exam Notes Generator</span> — notes, quiz, revision.</span><span>Demo AI unless a Gemini key is set • Stripe demo only</span></div></footer></div>; }
