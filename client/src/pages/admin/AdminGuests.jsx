import { useEffect, useState } from 'react';
import api from '../../services/api';
const empty={ name:'', mobile:'', email:'', address:'', idProofType:'Aadhaar', idProofNumber:'', idProofUrl:'' };
export default function AdminGuests(){
  const [rows,setRows]=useState([]); const [form,setForm]=useState(empty); const [q,setQ]=useState(''); const [msg,setMsg]=useState('');
  const load=()=>api.get('/guests').then(r=>setRows(r.data)).catch(()=>setMsg('Backend not reachable.'));
  useEffect(load,[]);
  const submit=async(e)=>{ e.preventDefault(); try{ if(form._id) await api.put(`/guests/${form._id}`,form); else await api.post('/guests',form); setForm(empty); load(); }catch(x){ setMsg(x.response?.data?.message||'Save failed'); } };
  const del=async(id)=>{ if(confirm('Delete this guest?')){ await api.delete(`/guests/${id}`); load(); } };
  const filtered=rows.filter(g=>(g.name+g.mobile+(g.email||'')).toLowerCase().includes(q.toLowerCase()));
  return (<div><h1>Guests</h1>{msg&&<p className="error">{msg}</p>}
    <form className="card form" onSubmit={submit}>
      <input placeholder="Guest name *" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
      <input placeholder="Mobile *" required value={form.mobile} onChange={e=>setForm({...form,mobile:e.target.value})}/>
      <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
      <input placeholder="Address" value={form.address} onChange={e=>setForm({...form,address:e.target.value})}/>
      <select value={form.idProofType} onChange={e=>setForm({...form,idProofType:e.target.value})}>{['Aadhaar','PAN','Passport','Driving Licence','Other'].map(x=><option key={x}>{x}</option>)}</select>
      <input placeholder="ID proof number" value={form.idProofNumber} onChange={e=>setForm({...form,idProofNumber:e.target.value})}/>
      <input placeholder="ID proof photo URL" value={form.idProofUrl} onChange={e=>setForm({...form,idProofUrl:e.target.value})}/>
      <button className="btn btn-gold">{form._id?'Update Guest':'Add Guest'}</button></form>
    <input className="search" placeholder="Search guest by name / mobile…" value={q} onChange={e=>setQ(e.target.value)}/>
    <div className="table-wrap"><table><thead><tr><th>Name</th><th>Mobile</th><th>Email</th><th>ID Proof</th><th>Actions</th></tr></thead><tbody>
      {filtered.map(g=><tr key={g._id}><td>{g.name}</td><td>{g.mobile}</td><td>{g.email||'-'}</td><td>{g.idProofType}: {g.idProofNumber||'-'} {g.idProofUrl && <a href={g.idProofUrl} target="_blank" rel="noreferrer">View</a>}</td>
      <td><button onClick={()=>setForm(g)}>Edit</button> <button onClick={()=>del(g._id)}>Delete</button></td></tr>)}
    </tbody></table></div></div>);
}
