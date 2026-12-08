import { useEffect, useState } from 'react';
import api from '../../services/api';
export default function AdminEnquiries(){
  const [rows,setRows]=useState([]); const [msg,setMsg]=useState('');
  const load=()=>api.get('/enquiries').then(r=>setRows(r.data)).catch(()=>setMsg('Backend not reachable.'));
  useEffect(load,[]);
  const setStatus=async(e,status)=>{ await api.put(`/enquiries/${e._id}`,{status}); load(); };
  const del=async(id)=>{ if(confirm('Delete this enquiry?')){ await api.delete(`/enquiries/${id}`); load(); } };
  return (<div><h1>Website Enquiries</h1>{msg&&<p className="error">{msg}</p>}
    <div className="table-wrap"><table><thead><tr><th>Name</th><th>Contact</th><th>Dates</th><th>Room</th><th>Message</th><th>Status</th><th></th></tr></thead><tbody>
      {rows.map(e=><tr key={e._id}><td>{e.name}</td><td>{e.mobile||''}<br/>{e.email||''}</td><td>{e.checkIn?.slice(0,10)||'-'} → {e.checkOut?.slice(0,10)||'-'}</td><td>{e.roomType||'-'}</td><td>{e.message||'-'}</td>
      <td><select value={e.status} onChange={x=>setStatus(e,x.target.value)}>{['New','Contacted','Converted','Closed'].map(s=><option key={s}>{s}</option>)}</select></td>
      <td><button onClick={()=>del(e._id)}>Delete</button></td></tr>)}
    </tbody></table></div></div>);
}
