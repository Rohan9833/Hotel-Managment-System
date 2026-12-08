import { useEffect, useState } from 'react';
import api from '../../services/api';
import { inr } from '../../components/RoomCard';
const empty={ name:'', slug:'', description:'', price:'', capacity:2, beds:'', size:'', amenities:'', images:'', showOnWebsite:true, featured:false };
export default function AdminRoomTypes(){
  const [rows,setRows]=useState([]); const [form,setForm]=useState(empty); const [msg,setMsg]=useState('');
  const load=()=>api.get('/room-types').then(r=>setRows(r.data)).catch(()=>setMsg('Backend not reachable.'));
  useEffect(load,[]);
  const submit=async(e)=>{ e.preventDefault(); const payload={...form, price:Number(form.price), amenities:String(form.amenities).split(',').map(x=>x.trim()).filter(Boolean), images:String(form.images).split(',').map(x=>x.trim()).filter(Boolean), slug:form.slug||form.name.toLowerCase().replace(/[^a-z0-9]+/g,'-') };
    try{ if(form._id) await api.put(`/room-types/${form._id}`,payload); else await api.post('/room-types',payload); setForm(empty); load(); }catch(x){ setMsg(x.response?.data?.message||'Save failed'); } };
  const del=async(id)=>{ if(confirm('Delete this room type?')){ await api.delete(`/room-types/${id}`); load(); } };
  const F=(k,props={})=>(<input key={k} placeholder={k} value={form[k]??''} onChange={e=>setForm({...form,[k]:e.target.value})} {...props}/>);
  return (<div><h1>Website Rooms (Room Types)</h1><p>These are shown to visitors. Use Show/Hide to control the website.</p>{msg&&<p className="error">{msg}</p>}
    <form className="card form" onSubmit={submit}>{F('name',{required:true,placeholder:'Name e.g. Deluxe King Room'})}{F('slug',{placeholder:'Slug (auto if empty)'})}{F('price',{type:'number',required:true,placeholder:'Price per night'})}{F('capacity',{type:'number',placeholder:'Capacity'})}{F('beds',{placeholder:'Beds'})}{F('size',{placeholder:'Size e.g. 380 sq.ft.'})}
      <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}></textarea>
      <input placeholder="Amenities (comma separated)" value={form.amenities} onChange={e=>setForm({...form,amenities:e.target.value})}/>
      <input placeholder="Image URLs (comma separated)" value={form.images} onChange={e=>setForm({...form,images:e.target.value})}/>
      <label className="check"><input type="checkbox" checked={form.showOnWebsite} onChange={e=>setForm({...form,showOnWebsite:e.target.checked})}/> Show on website</label>
      <label className="check"><input type="checkbox" checked={form.featured} onChange={e=>setForm({...form,featured:e.target.checked})}/> Featured on home page</label>
      <button className="btn btn-gold">{form._id?'Update Room Type':'Add Room Type'}</button></form>
    <div className="table-wrap"><table><thead><tr><th>Name</th><th>Price</th><th>On Website</th><th>Actions</th></tr></thead><tbody>
      {rows.map(r=><tr key={r._id}><td>{r.name}</td><td>{inr(r.price)}</td><td>{r.showOnWebsite?'Shown':'Hidden'}</td>
      <td><button onClick={()=>setForm({...r, amenities:(r.amenities||[]).join(', '), images:(r.images||[]).join(', ')})}>Edit</button> <button onClick={()=>del(r._id)}>Delete</button></td></tr>)}
    </tbody></table></div></div>);
}
