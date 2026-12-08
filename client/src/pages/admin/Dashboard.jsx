import { useEffect, useState } from 'react';
import api from '../../services/api';
import { inr } from '../../components/RoomCard';
const demo={ checkInsToday:3, checkOutsToday:2, occupiedRooms:5, vacantRooms:7, totalRooms:12, incomeToday:22000, incomeThisMonth:184000, pendingPayments:19000, newEnquiries:1, recentBookings:[] };
export default function Dashboard(){
  const [d,setD]=useState(demo); const [offline,setOffline]=useState(false);
  useEffect(()=>{ api.get('/dashboard').then(r=>setD(r.data)).catch(()=>setOffline(true)); },[]);
  const cards=[['Check-ins Today',d.checkInsToday],['Check-outs Today',d.checkOutsToday],['Occupied Rooms',d.occupiedRooms],['Vacant Rooms',d.vacantRooms],['Total Rooms',d.totalRooms],['Income Today',inr(d.incomeToday)],['Income This Month',inr(d.incomeThisMonth)],['Pending Payments',inr(d.pendingPayments)],['New Enquiries',d.newEnquiries]];
  return (<div><h1>Dashboard</h1>{offline && <p className="error">Backend not reachable — showing demo numbers.</p>}
    <div className="stat-grid">{cards.map(([l,v])=><div className="stat" key={l}><strong>{v}</strong><span>{l}</span></div>)}</div>
    <h2>Recent Bookings</h2><div className="table-wrap"><table><thead><tr><th>Guest</th><th>Room</th><th>Check-in</th><th>Status</th><th>Balance</th></tr></thead>
    <tbody>{(d.recentBookings||[]).map(b=><tr key={b._id}><td>{b.guest?.name||'-'}</td><td>{b.room?.roomNumber||'-'}</td><td>{b.checkIn?.slice(0,10)}</td><td>{b.status}</td><td>{inr(b.balancePending)}</td></tr>)}</tbody></table></div></div>);
}
