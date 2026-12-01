const BASE = import.meta.env.VITE_API_URL || '';
export async function api(path, { method='GET', body, token } = {}) {
  const t = token || localStorage.getItem('token');
  const r = await fetch(BASE + path, { method, headers: { 'Content-Type':'application/json', ...(t?{Authorization:`Bearer ${t}`}:{}) }, body: body?JSON.stringify(body):undefined });
  const data = await r.json().catch(()=>({}));
  if (!r.ok) throw new Error(data.message || 'Request failed');
  return data;
}
export async function downloadPdf(id) {
  const t = localStorage.getItem('token');
  const r = await fetch((import.meta.env.VITE_API_URL||'') + `/api/notes/${id}/pdf`, { headers:{ Authorization:`Bearer ${t}` } });
  if (!r.ok) throw new Error('PDF download failed');
  const blob = await r.blob(); const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href=url; a.download='notes.pdf'; a.click(); URL.revokeObjectURL(url);
}
