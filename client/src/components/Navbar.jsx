import { Link, NavLink } from 'react-router-dom';
export default function Navbar(){
  return (<header className="nav"><div className="container nav-inner">
    <Link to="/" className="brand"><span className="brand-mark">RO</span><span>The Royal Orchid<em>Palace Hotel</em></span></Link>
    <nav>
      <NavLink to="/">Home</NavLink><NavLink to="/rooms">Rooms & Suites</NavLink>
      <NavLink to="/gallery">Gallery</NavLink><NavLink to="/contact">Contact</NavLink>
      <NavLink to="/login" className="btn btn-gold small">Owner Login</NavLink>
    </nav></div></header>);
}
