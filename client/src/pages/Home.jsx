import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { dummyRoomTypes, dummySettings, IMAGES } from '../data/dummy';
import RoomCard from '../components/RoomCard';
export default function Home(){
  const [rooms,setRooms]=useState(dummyRoomTypes); const [s,setS]=useState(dummySettings);
  useEffect(()=>{ (async()=>{ try{ const [r,st]=await Promise.all([api.get('/public/room-types'), api.get('/public/settings')]);
    if(r.data?.length) setRooms(r.data); if(st.data?.hotelName) setS({...dummySettings,...st.data}); }catch{} })(); },[]);
  return (<>
    <section className="hero" style={{backgroundImage:`url(${s.heroImage || IMAGES.lobby})`}}><div className="hero-overlay"><div className="container">
      <p className="eyebrow">Welcome to</p><h1>{s.hotelName}</h1><p className="hero-tag">{s.tagline}</p>
      <div className="hero-actions"><Link className="btn btn-gold" to="/rooms">Explore Rooms</Link><Link className="btn btn-light" to="/contact">Book Your Stay</Link></div>
      <div className="hero-stats"><div><strong>120+</strong><span>Luxury Rooms</span></div><div><strong>4.9 ★</strong><span>Guest Rating</span></div><div><strong>25 Years</strong><span>Of Hospitality</span></div></div>
    </div></div></section>
    <section className="section container"><p className="eyebrow center">About Us</p><h2 className="center">A Palace in the Heart of the City</h2><p className="lead center">{s.about}</p>
      <div className="amenities-grid">{[['Infinity Pool',IMAGES.pool],['Spa & Wellness',IMAGES.spa],['Fine Dining',IMAGES.restaurant],['Grand Lobby',IMAGES.lobby]].map(([t,img])=><div className="amenity" key={t}><img src={img} alt={t}/><h3>{t}</h3></div>)}</div></section>
    <section className="section alt"><div className="container"><p className="eyebrow center">Stay With Us</p><h2 className="center">Rooms & Suites</h2>
      <div className="grid rooms-strip">{rooms.filter(r=>r.featured).slice(0,3).map(r=><RoomCard key={r._id} room={r}/>)}</div>
      <div className="center mt"><Link className="btn btn-dark" to="/rooms">View All Rooms</Link></div></div></section>
    <section className="cta"><div className="container center"><h2>Experience Royal Hospitality</h2><p>Call us on {s.phone} or send a booking enquiry — our team replies within a few hours.</p><Link className="btn btn-gold" to="/contact">Send Enquiry</Link></div></section>
  </>);
}
