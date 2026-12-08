import { Link } from 'react-router-dom';
export default function Footer(){
  return (<footer className="footer"><div className="container footer-grid">
    <div><h3>The Royal Orchid Palace</h3><p>Timeless luxury, royal hospitality. Grand rooms, fine dining, spa and an infinity pool in the heart of the city.</p></div>
    <div><h4>Explore</h4><Link to="/rooms">Rooms & Suites</Link><Link to="/gallery">Gallery</Link><Link to="/contact">Contact & Location</Link></div>
    <div><h4>Contact</h4><p>12 Palace Road, MG Road, Bengaluru 560001</p><p>+91 98765 43210</p><p>stay@royalorchidpalace.com</p></div>
    <div><h4>Reception</h4><p>Check-in: 2:00 PM</p><p>Check-out: 11:00 AM</p><p>Open 24 × 7</p></div>
  </div><div className="footer-bottom">© {new Date().getFullYear()} The Royal Orchid Palace. All rights reserved.</div></footer>);
}
