require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const RoomType = require('../models/RoomType');
const Room = require('../models/Room');
const Guest = require('../models/Guest');
const Booking = require('../models/Booking');
const Payment = require('../models/Payment');
const Enquiry = require('../models/Enquiry');
const Setting = require('../models/Setting');
const U = (id) => `https://images.unsplash.com/${id}?q=80&w=1600&auto=format&fit=crop`;
const img = {
  deluxe: U('photo-1611892440504-42a792e24d32'), suite: U('photo-1582719478250-c89cae4dc85b'),
  family: U('photo-1590490360182-c33d57733427'), royal: U('photo-1578683010236-d716f9a3f461'),
  lobby: U('photo-1566073771259-6a8506099945'), pool: U('photo-1571896349842-33c89424de2d'),
  spa: U('photo-1544161515-4ab6ce6db874'), restaurant: U('photo-1414235077428-338989a2e8c0'),
  room2: U('photo-1591088398332-8a7791972843'), room3: U('photo-1618773928121-c32242e63f39')
};
// Populates the database with the dummy hotel data. Assumes mongoose is
// already connected (the CLI block below connects when run directly).
// WARNING: wipes the seeded collections first — never run on real data.
const runSeed = async () => {
  await Promise.all([User.deleteMany(), RoomType.deleteMany(), Room.deleteMany(), Guest.deleteMany(), Booking.deleteMany(), Payment.deleteMany(), Enquiry.deleteMany(), Setting.deleteMany()]);
  const admin = await User.create({ name: process.env.ADMIN_NAME || 'Hotel Admin', email: process.env.ADMIN_EMAIL || 'admin@royalorchid.com', password: process.env.ADMIN_PASSWORD || 'admin123', role: 'admin' });
  const types = await RoomType.create([
    { name:'Deluxe King Room', slug:'deluxe-king-room', description:'Elegant king room with city views, marble bathroom and handcrafted furnishings.', price:4500, capacity:2, beds:'1 King Bed', size:'380 sq.ft.', amenities:['Free WiFi','AC','Smart TV','Mini Bar','Tea/Coffee','Room Service'], images:[img.deluxe, img.room2], showOnWebsite:true, featured:true },
    { name:'Premium Suite', slug:'premium-suite', description:'Spacious suite with separate living area, soaking tub and panoramic views.', price:8500, capacity:3, beds:'1 King Bed + Sofa Bed', size:'620 sq.ft.', amenities:['Free WiFi','AC','Living Room','Bathtub','Mini Bar','Breakfast Included'], images:[img.suite, img.room3], showOnWebsite:true, featured:true },
    { name:'Royal Palace Suite', slug:'royal-palace-suite', description:'Our signature suite — private terrace, dining area, butler service and opulent interiors.', price:18000, capacity:4, beds:'2 King Beds', size:'1100 sq.ft.', amenities:['Private Terrace','Butler Service','Jacuzzi','Dining Area','Breakfast Included','Airport Pickup'], images:[img.royal, img.lobby], showOnWebsite:true, featured:true },
    { name:'Family Room', slug:'family-room', description:'Comfortable family room with two beds, kids amenities and garden views.', price:6500, capacity:4, beds:'1 King + 1 Twin', size:'520 sq.ft.', amenities:['Free WiFi','AC','Smart TV','Kids Amenities','Room Service'], images:[img.family, img.room2], showOnWebsite:true }
  ]);
  const roomsData=[]; let n=101;
  for (let f=1; f<=3; f++){ for (let i=0;i<4;i++){ roomsData.push({ roomNumber:String(f*100+i+1), roomType: types[i%4]._id, floor:f, status: i===0&&f===1?'Occupied': i===1&&f===1?'Cleaning':'Vacant' }); } }
  const rooms = await Room.create(roomsData);
  const guests = await Guest.create([
    { name:'Aarav Sharma', mobile:'9876543210', email:'aarav@example.com', idProofType:'Aadhaar', idProofNumber:'XXXX-XXXX-1234', address:'Mumbai, Maharashtra' },
    { name:'Priya Patel', mobile:'9822011223', email:'priya@example.com', idProofType:'PAN', idProofNumber:'ABCDE1234F', address:'Ahmedabad, Gujarat' },
    { name:'Rohan Mehta', mobile:'9812345678', email:'rohan@example.com', idProofType:'Aadhaar', idProofNumber:'XXXX-XXXX-5678', address:'Delhi' },
    { name:'Sneha Kulkarni', mobile:'9890012345', email:'sneha@example.com', idProofType:'Passport', idProofNumber:'N1234567', address:'Pune, Maharashtra' }
  ]);
  const today=new Date(); const plus=d=>{ const x=new Date(today); x.setDate(x.getDate()+d); return x; };
  const bookings = await Booking.create([
    { guest:guests[0]._id, room:rooms[0]._id, roomType:types[0]._id, checkIn:today, checkOut:plus(2), totalAmount:9000, advancePaid:5000, status:'Checked-In', source:'Walk-in' },
    { guest:guests[1]._id, room:rooms[4]._id, roomType:types[1]._id, checkIn:plus(1), checkOut:plus(3), totalAmount:17000, advancePaid:17000, status:'Booked', source:'Website' },
    { guest:guests[2]._id, room:rooms[5]._id, roomType:types[2]._id, checkIn:plus(-3), checkOut:today, totalAmount:36000, advancePaid:36000, status:'Checked-Out', source:'Phone' },
    { guest:guests[3]._id, room:rooms[8]._id, roomType:types[3]._id, checkIn:plus(4), checkOut:plus(6), totalAmount:13000, advancePaid:3000, status:'Booked', source:'Website' }
  ]);
  await Payment.create([
    { booking:bookings[0]._id, amount:5000, method:'UPI', note:'Advance' },
    { booking:bookings[1]._id, amount:17000, method:'Card', note:'Full payment' },
    { booking:bookings[2]._id, amount:36000, method:'UPI', note:'Full payment' },
    { booking:bookings[3]._id, amount:3000, method:'Cash', note:'Advance' }
  ]);
  await Enquiry.create([{ name:'Karan Singh', mobile:'9810098100', email:'karan@example.com', checkIn:plus(7), checkOut:plus(9), roomType:'Premium Suite', guests:2, message:'Need early check-in please.', status:'New' }]);
  await Setting.create({ hotelName:'The Royal Orchid Palace', tagline:'Timeless luxury, royal hospitality', about:'A luxury palace hotel blending royal heritage with modern comfort — grand lobby, fine dining, spa and an infinity pool.', heroImage:img.lobby, address:'12 Palace Road, MG Road, Bengaluru, Karnataka 560001', phone:'+91 98765 43210', email:'stay@royalorchidpalace.com', mapUrl:'https://www.google.com/maps?q=MG+Road+Bengaluru', gallery:[img.lobby, img.pool, img.spa, img.restaurant, img.deluxe, img.suite, img.royal, img.family], socials:{ instagram:'https://instagram.com', facebook:'https://facebook.com', twitter:'https://x.com' } });
  return { admin: admin.email, roomTypes: types.length, rooms: rooms.length, guests: guests.length, bookings: bookings.length };
};
module.exports = runSeed;
// CLI use: `npm run seed` from server/ — connects, seeds, disconnects.
if (require.main === module) {
  (async () => {
    await connectDB();
    const result = await runSeed();
    console.log('Seed complete. Admin:', result.admin);
    await mongoose.disconnect(); process.exit(0);
  })().catch(e=>{ console.error(e); process.exit(1); });
}
