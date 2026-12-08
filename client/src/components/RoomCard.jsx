import { Link } from 'react-router-dom';
export const inr = (n) => '₹' + Number(n||0).toLocaleString('en-IN');
export default function RoomCard({ room }){
  return (<article className="room-card">
    <img src={room.images?.[0]} alt={room.name} />
    <div className="room-card-body"><div className="room-meta"><span>{room.size}</span><span>Up to {room.capacity} guests</span></div>
    <h3>{room.name}</h3><p>{room.description}</p>
    <div className="room-foot"><div><strong>{inr(room.price)}</strong><small> / night</small></div>
    <Link className="btn btn-outline small" to={`/rooms/${room.slug || room._id}`}>View Room</Link></div></div></article>);
}
