import { useEffect, useState } from 'react';
import api from '../services/api';
import { dummyRoomTypes } from '../data/dummy';
import RoomCard from '../components/RoomCard';
export default function Rooms(){
  const [rooms,setRooms]=useState(dummyRoomTypes);
  useEffect(()=>{ api.get('/public/room-types').then(r=>{ if(r.data?.length) setRooms(r.data); }).catch(()=>{}); },[]);
  return (<section className="section container"><p className="eyebrow center">Stay With Us</p><h1 className="center">Rooms & Suites</h1>
    <p className="lead center">Every room is managed live by the hotel owner — photos and prices here are always up to date.</p>
    <div className="grid">{rooms.map(r=><RoomCard key={r._id} room={r}/>)}</div></section>);
}
