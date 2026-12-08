import { useEffect, useState } from 'react';
import api from '../../services/api';
export default function AdminSettings(){
  const [form,setForm]=useState({}); const [msg,setMsg]=useState('');
  useEffect(()=>{ api.get('/settings').then(r=>setForm(r.data||{})).catch(()=>setMsg('Backend not reachable.')); },[]);
  const submit=async(e)=>{ e.preventDefault(); const payload={...form, gallery:String(form.gallery||'').split(',').map(x=>typeof x==='string'?x.trim():x).filter(Boolean), socials:{ instagram:form.instagram||'', facebook:form.facebook||'', twitter:form.twitter||'' } };
    if(Array.isArray(form.gallery)) payload.gallery=form.gallery;
    try{ const {data}=await api.put('/settings',payload); setForm({...data, instagram:data.socials?.instagram||'', facebook:data.socials?.facebook||'', twitter:data.socials?.twitter||''}); setMsg('Settings saved — website updated.'); }catch(x){ setMsg(x.response?.data?.message||'Save failed'); } };
  const F=(k,label)=>(<label key={k}>{label}<input value={form[k]||''} onChange={e=>setForm({...form,[k]:e.target.value})}/></label>);
  return (<div><h1>Website Settings</h1><p>Everything here appears on the public website.</p>{msg&&<p className="success">{msg}</p>}
    <form className="card form" onSubmit={submit}>
      {F('hotelName','Hotel name')}{F('tagline','Tagline')}{F('heroImage','Hero image URL')}{F('logo','Logo URL')}{F('phone','Phone')}{F('email','Email')}{F('address','Address')}{F('mapUrl','Google Maps link')}{F('checkInTime','Check-in time')}{F('checkOutTime','Check-out time')}{F('instagram','Instagram URL')}{F('facebook','Facebook URL')}
      <label>About text<textarea value={form.about||''} onChange={e=>setForm({...form,about:e.target.value})}></textarea></label>
      <label>Gallery image URLs (comma separated)<textarea value={Array.isArray(form.gallery)?form.gallery.join(', '):form.gallery||''} onChange={e=>setForm({...form,gallery:e.target.value})}></textarea></label>
      <button className="btn btn-gold">Save Settings</button></form></div>);
}
