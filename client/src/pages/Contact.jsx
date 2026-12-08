import { useState } from 'react';
import api from '../services/api';
import { dummySettings } from '../data/dummy';
const empty={ name:'', mobile:'', email:'', checkIn:'', checkOut:'', roomType:'Deluxe King Room', guests:2, message:'' };
export default function Contact(){
  const [form,setForm]=useState(empty); const [done,setDone]=useState(''); const s=dummySettings;
  const set=(e)=>setForm({...form,[e.target.name]:e.target.value});
  const submit=async(e)=>{ e.preventDefault(); try{ await api.post('/public/enquiries', form); setDone('Thank you! Your enquiry has been sent. Our team will call you shortly.'); setForm(empty); }catch{ setDone('Saved locally — please also call us on '+s.phone+' to confirm. (Backend not reachable)'); } };
  return (<section className="section container"><p className="eyebrow center">Location & Contact</p><h1 className="center">Visit Us</h1>
    <div className="contact-grid"><div className="card"><h3>Hotel Address</h3><p>{s.address}</p><p><strong>Phone:</strong> {s.phone}</p><p><strong>Email:</strong> {s.email}</p>
      <a className="btn btn-dark" href={s.mapUrl} target="_blank" rel="noreferrer">Open in Google Maps</a>
      <iframe title="Hotel location map" className="map" src="https://www.google.com/maps?q=MG+Road+Bengaluru&output=embed" loading="lazy"></iframe></div>
    <form className="card form" onSubmit={submit}><h3>Booking Enquiry</h3>
      {done && <p className="success">{done}</p>}
      <input name="name" placeholder="Your name *" required value={form.name} onChange={set}/>
      <input name="mobile" placeholder="Mobile number" value={form.mobile} onChange={set}/>
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={set}/>
      <label>Check-in<input name="checkIn" type="date" value={form.checkIn} onChange={set}/></label>
      <label>Check-out<input name="checkOut" type="date" value={form.checkOut} onChange={set}/></label>
      <select name="roomType" value={form.roomType} onChange={set}><option>Deluxe King Room</option><option>Premium Suite</option><option>Royal Palace Suite</option><option>Family Room</option></select>
      <input name="guests" type="number" min="1" placeholder="Guests" value={form.guests} onChange={set}/>
      <textarea name="message" placeholder="Message" value={form.message} onChange={set}></textarea>
      <button className="btn btn-gold">Send Enquiry</button></form></div></section>);
}
