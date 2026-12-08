import { NavLink, Outlet, useNavigate } from 'react-router-dom';
const links=[['/admin','Dashboard'],['/admin/rooms','Physical Rooms'],['/admin/room-types','Website Rooms'],['/admin/bookings','Bookings'],['/admin/guests','Guests'],['/admin/payments','Payments'],['/admin/enquiries','Enquiries'],['/admin/settings','Website Settings']];
export default function AdminLayout(){
  const navigate=useNavigate();
  const logout=()=>{ localStorage.removeItem('hotelUser'); navigate('/login'); };
  return (<div className="admin-shell"><aside className="sidebar">
    <div className="sidebar-brand">Royal Orchid<small>Admin Panel</small></div>
    {links.map(([to,label])=><NavLink key={to} to={to} end={to==='/admin'}>{label}</NavLink>)}
    <NavLink to="/">View Website</NavLink>
    <button onClick={logout} className="btn btn-gold">Logout</button></aside>
    <main className="admin-main"><Outlet/></main></div>);
}
