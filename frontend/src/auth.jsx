import { createContext, useContext, useEffect, useState } from 'react'; import { api } from './api';
const Ctx = createContext(null); export const useAuth = () => useContext(Ctx);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); const [loading, setLoading] = useState(true);
  useEffect(()=>{ const t = localStorage.getItem('token'); if(!t){ setLoading(false); return; } api('/api/auth/me').then(setUser).catch(()=>localStorage.removeItem('token')).finally(()=>setLoading(false)); },[]);
  const login = async (email,password)=>{ const d=await api('/api/auth/login',{method:'POST',body:{email,password}}); localStorage.setItem('token',d.token); setUser(d.user); return d; };
  const register = async (name,email,password)=>{ const d=await api('/api/auth/register',{method:'POST',body:{name,email,password}}); localStorage.setItem('token',d.token); setUser(d.user); return d; };
  const logout = ()=>{ localStorage.removeItem('token'); setUser(null); };
  const refresh = async ()=>{ try{ setUser(await api('/api/auth/me')); }catch(e){} };
  return <Ctx.Provider value={{ user, loading, login, register, logout, refresh }}>{children}</Ctx.Provider>;
}
