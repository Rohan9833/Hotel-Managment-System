import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { dummyRoomTypes } from '../data/dummy';
import { inr } from '../components/RoomCard';
export default function RoomDetail(){
  const { id } = useParams();
  const [room,setRoom]=useState(()=>dummyRoomTypes.find(r=>r.slug===id || r._id===id) || dummyRoomTypes[0]);
  useEffect(()=>{ api.get(`/public/room-types/${id}`).then(r=>setRoom(r.data)).catch(()=>{}); },[id]);
  if(!room) return <div className="section container">Room not found.</div>;
  return (<section className="section container"><div className="detail-grid">
    <div>{(room.images||[]).map((img,i)=><img key={i} className={i===0?'detail-main':'detail-thumb'} src={img} alt={room.name}/>)}</div>
    <div><p className="eyebrow">Room & Suite</p><h1>{room.name}</h1><p className="lead">{room.description}</p>
      <ul className="specs"><li><strong>Price:</strong> {inr(room.price)} / night</li><li><strong>Size:</strong> {room.size}</li><li><strong>Beds:</strong> {room.beds}</li><li><strong>Capacity:</strong> {room.capacity} guests</li></ul>
      <h3>Amenities</h3><div className="chips">{(room.amenities||[]).map(a=><span key={a}>{a}</span>)}</div>
      <Link className="btn btn-gold mt" to="/contact">Book This Room</Link></div></div></section>);
}
