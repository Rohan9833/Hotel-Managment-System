import { useEffect, useState } from 'react';
import api from '../../services/api';
import { inr } from '../../components/RoomCard';
const empty={ booking:'', amount:'', method:'Cash', note:'' };
export default function AdminPayments(){
  const [rows,setRows]=useState([]); const [bookings,setBookings]=useState([]); const [guests,setGuests]=useState([]); const [form,setForm]=useState(empty); const [msg,setMsg]=useState('');
  const load=()=>{ api.get('/payments').then(r=>setRows(r.data)).catch(()=>setMsg('Backend not reachable.')); api.get('/bookings').then(r=>setBookings(r.data)).catch(()=>{}); api.get('/guests').then(r=>setGuests(r.data)).catch(()=>{}); };
  useEffect(load,[]);
  const label=b=>{ const g=guests.find(x=>x._id===(b.guest?._id||b.guest)); return `${g?.name||'Booking'} — ${inr(b.totalAmount)} (${b.checkIn?.slice(0,10)||''})`; };
  const submit=async(e)=>{ e.preventDefault(); try{ if(form._id) await api.put(`/payments/${form._id}`,{...form,amount:Number(form.amount)}); else await api.post('/payments',{...form,amount:Number(form.amount)}); setForm(empty); load(); }catch(x){ setMsg(x.response?.data?.message||'Save failed'); } };
  const del=async(id)=>{ if(confirm('Delete this payment?')){ await api.delete(`/payments/${id}`); load(); } };
  const total=rows.reduce((t,p)=>t+p.amount,0);
  return (<div><h1>Payments</h1><p>Total collected (all records below): <strong>{inr(total)}</strong></p>{msg&&<p className="error">{msg}</p>}
    <form className="card form inline-form" onSubmit={submit}>
      <select required value={form.booking} onChange={e=>setForm({...form,booking:e.target.value})}><option value="">Select booking…</option>{bookings.map(b=><option key={b._id} value={b._id}>{label(b)}</option>)}</select>
      <input type="number" required placeholder="Amount" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})}/>
      <select value={form.method} onChange={e=>setForm({...form,method:e.target.value})}>{['Cash','UPI','Card','Bank Transfer'].map(m=><option key={m}>{m}</option>)}</select>
      <input placeholder="Note" value={form.note} onChange={e=>setForm({...form,note:e.target.value})}/>
      <button className="btn btn-gold">{form._id?'Update':'Add Payment'}</button></form>
    <div className="table-wrap"><table><thead><tr><th>Date</th><th>Booking</th><th>Amount</th><th>Method</th><th>Note</th><th>Actions</th></tr></thead><tbody>
      {rows.map(p=><tr key={p._id}><td>{p.date?.slice(0,10)}</td><td>{bookings.find(b=>b._id===(p.booking?._id||p.booking)) ? label(bookings.find(b=>b._id===(p.booking?._id||p.booking))) : '-'}</td><td>{inr(p.amount)}</td><td>{p.method}</td><td>{p.note||'-'}</td>
      <td><button onClick={()=>setForm({...p, booking:p.booking?._id||p.booking})}>Edit</button> <button onClick={()=>del(p._id)}>Delete</button></td></tr>)}
    </tbody></table></div></div>);
}
