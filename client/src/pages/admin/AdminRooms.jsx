import { useEffect, useState } from 'react';
import api from '../../services/api';
const empty={ roomNumber:'', roomType:'', floor:1, status:'Vacant' };
export default function AdminRooms(){
  const [rows,setRows]=useState([]); const [types,setTypes]=useState([]); const [form,setForm]=useState(empty); const [msg,setMsg]=useState('');
  const load=()=>{ api.get('/rooms').then(r=>setRows(r.data)).catch(()=>setMsg('Backend not reachable.')); api.get('/room-types').then(r=>setTypes(r.data)).catch(()=>{}); };
  useEffect(load,[]);
  const submit=async(e)=>{ e.preventDefault(); try{ if(form._id) await api.put(`/rooms/${form._id}`,form); else await api.post('/rooms',form); setForm(empty); load(); }catch(x){ setMsg(x.response?.data?.message||'Save failed'); } };
  const del=async(id)=>{ if(confirm('Delete this room?')){ await api.delete(`/rooms/${id}`); load(); } };
  return (<div><h1>Physical Rooms</h1><p>Actual rooms in the hotel, by number. Website visitors never see this list.</p>{msg&&<p className="error">{msg}</p>}
    <form className="card form inline-form" onSubmit={submit}>
      <input placeholder="Room number e.g. 101" required value={form.roomNumber} onChange={e=>setForm({...form,roomNumber:e.target.value})}/>
      <select value={form.roomType} onChange={e=>setForm({...form,roomType:e.target.value})}><option value="">Room type…</option>{types.map(t=><option key={t._id} value={t._id}>{t.name}</option>)}</select>
      <input type="number" placeholder="Floor" value={form.floor} onChange={e=>setForm({...form,floor:e.target.value})}/>
      <select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>{['Vacant','Occupied','Cleaning','Maintenance'].map(s=><option key={s}>{s}</option>)}</select>
      <button className="btn btn-gold">{form._id?'Update':'Add Room'}</button></form>
    <div className="table-wrap"><table><thead><tr><th>Room</th><th>Type</th><th>Floor</th><th>Status</th><th>Actions</th></tr></thead><tbody>
      {rows.map(r=><tr key={r._id}><td>{r.roomNumber}</td><td>{types.find(t=>t._id===(r.roomType?._id||r.roomType))?.name||'-'}</td><td>{r.floor}</td>
      <td><select value={r.status} onChange={async e=>{ await api.put(`/rooms/${r._id}`,{status:e.target.value}); load(); }}>{['Vacant','Occupied','Cleaning','Maintenance'].map(s=><option key={s}>{s}</option>)}</select></td>
      <td><button onClick={()=>setForm({...r, roomType:r.roomType?._id||r.roomType||''})}>Edit</button> <button onClick={()=>del(r._id)}>Delete</button></td></tr>)}
    </tbody></table></div></div>);
}
