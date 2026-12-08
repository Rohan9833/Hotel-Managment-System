import { useEffect, useState } from 'react';
import api from '../../services/api';
import { inr } from '../../components/RoomCard';
const empty={ guest:'', room:'', roomType:'', checkIn:'', checkOut:'', adults:2, children:0, totalAmount:'', advancePaid:'', status:'Booked', source:'Walk-in', notes:'' };
export default function AdminBookings(){
  const [rows,setRows]=useState([]); const [guests,setGuests]=useState([]); const [rooms,setRooms]=useState([]); const [types,setTypes]=useState([]); const [form,setForm]=useState(empty); const [msg,setMsg]=useState('');
  const load=()=>{ api.get('/bookings').then(r=>setRows(r.data)).catch(()=>setMsg('Backend not reachable.'));
    api.get('/guests').then(r=>setGuests(r.data)).catch(()=>{}); api.get('/rooms').then(r=>setRooms(r.data)).catch(()=>{}); api.get('/room-types').then(r=>setTypes(r.data)).catch(()=>{}); };
  useEffect(load,[]);
  // bookings list endpoint does not populate by default in list view fallback: fetch details lazily is skipped; names resolved via guests/rooms lists
  const gName=id=>guests.find(g=>g._id===(id?._id||id))?.name || id?.name || '-';
  const rNum=id=>rooms.find(r=>r._id===(id?._id||id))?.roomNumber || id?.roomNumber || '-';
  const submit=async(e)=>{ e.preventDefault(); const payload={...form, totalAmount:Number(form.totalAmount||0), advancePaid:Number(form.advancePaid||0), room:form.room||undefined, roomType:form.roomType||undefined };
    try{ if(form._id) await api.put(`/bookings/${form._id}`,payload); else await api.post('/bookings',payload); setForm(empty); load(); }catch(x){ setMsg(x.response?.data?.message||'Save failed'); } };
  const del=async(id)=>{ if(confirm('Delete this booking?')){ await api.delete(`/bookings/${id}`); load(); } };
  const setStatus=async(b,status)=>{ await api.put(`/bookings/${b._id}`,{status}); load(); };
  return (<div><h1>Bookings</h1>{msg&&<p className="error">{msg}</p>}
    <form className="card form" onSubmit={submit}>
      <select required value={form.guest} onChange={e=>setForm({...form,guest:e.target.value})}><option value="">Select guest…</option>{guests.map(g=><option key={g._id} value={g._id}>{g.name} ({g.mobile})</option>)}</select>
      <select value={form.room} onChange={e=>setForm({...form,room:e.target.value})}><option value="">Select physical room…</option>{rooms.map(r=><option key={r._id} value={r._id}>Room {r.roomNumber} — {r.status}</option>)}</select>
      <select value={form.roomType} onChange={e=>setForm({...form,roomType:e.target.value})}><option value="">Room type…</option>{types.map(t=><option key={t._id} value={t._id}>{t.name}</option>)}</select>
      <label>Check-in<input type="date" required value={form.checkIn?.slice(0,10)||''} onChange={e=>setForm({...form,checkIn:e.target.value})}/></label>
      <label>Check-out<input type="date" required value={form.checkOut?.slice(0,10)||''} onChange={e=>setForm({...form,checkOut:e.target.value})}/></label>
      <input type="number" placeholder="Total amount" value={form.totalAmount} onChange={e=>setForm({...form,totalAmount:e.target.value})}/>
      <input type="number" placeholder="Advance paid" value={form.advancePaid} onChange={e=>setForm({...form,advancePaid:e.target.value})}/>
      <select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>{['Booked','Checked-In','Checked-Out','Cancelled'].map(s=><option key={s}>{s}</option>)}</select>
      <select value={form.source} onChange={e=>setForm({...form,source:e.target.value})}>{['Walk-in','Website','Phone'].map(s=><option key={s}>{s}</option>)}</select>
      <button className="btn btn-gold">{form._id?'Update Booking':'Create Booking'}</button></form>
    <div className="table-wrap"><table><thead><tr><th>Guest</th><th>Room</th><th>Dates</th><th>Total</th><th>Advance</th><th>Balance</th><th>Status</th><th>Actions</th></tr></thead><tbody>
      {rows.map(b=><tr key={b._id}><td>{gName(b.guest)}</td><td>{rNum(b.room)}</td><td>{b.checkIn?.slice(0,10)} → {b.checkOut?.slice(0,10)}</td><td>{inr(b.totalAmount)}</td><td>{inr(b.advancePaid)}</td><td>{inr(b.balancePending ?? (b.totalAmount-b.advancePaid))}</td>
      <td><select value={b.status} onChange={e=>setStatus(b,e.target.value)}>{['Booked','Checked-In','Checked-Out','Cancelled'].map(s=><option key={s}>{s}</option>)}</select></td>
      <td><button onClick={()=>setForm({...b, guest:b.guest?._id||b.guest, room:b.room?._id||b.room||'', roomType:b.roomType?._id||b.roomType||''})}>Edit</button> <button onClick={()=>del(b._id)}>Delete</button></td></tr>)}
    </tbody></table></div></div>);
}
