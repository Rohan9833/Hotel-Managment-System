import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
export default function Login(){
  const [form,setForm]=useState({ email:'admin@royalorchid.com', password:'admin123' }); const [err,setErr]=useState(''); const navigate=useNavigate();
  const submit=async(e)=>{ e.preventDefault(); setErr(''); try{ const {data}=await api.post('/auth/login', form); localStorage.setItem('hotelUser', JSON.stringify(data)); navigate('/admin'); }catch(x){ setErr(x.response?.data?.message || 'Login failed — is the backend running and seeded?'); } };
  return (<section className="section container narrow"><form className="card form" onSubmit={submit}><p className="eyebrow center">Owner Only</p><h1 className="center">Admin Login</h1>
    {err && <p className="error">{err}</p>}
    <input type="email" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required/>
    <input type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required/>
    <button className="btn btn-gold">Login to Admin Panel</button>
    <p className="hint">Demo (after running seed): admin@royalorchid.com / admin123</p></form></section>);
}
