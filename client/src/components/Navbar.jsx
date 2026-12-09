import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
export default function Navbar(){
  const [open,setOpen]=useState(false);
  const close=()=>setOpen(false);
  return (<header className="nav"><div className="container nav-inner">
    <Link to="/" className="brand" onClick={close}><span className="brand-mark">RO</span><span>The Royal Orchid<em>Palace Hotel</em></span></Link>
    <button className="nav-toggle" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?'✕':'☰'}</button>
    <nav className={open?'open':''}>
      <NavLink to="/" onClick={close}>Home</NavLink><NavLink to="/rooms" onClick={close}>Rooms & Suites</NavLink>
      <NavLink to="/gallery" onClick={close}>Gallery</NavLink><NavLink to="/contact" onClick={close}>Contact</NavLink>
      <NavLink to="/login" onClick={close} className="btn btn-gold small">Owner Login</NavLink>
    </nav></div></header>);
}
