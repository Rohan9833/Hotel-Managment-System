const U = (id) => `https://images.unsplash.com/${id}?q=80&w=1600&auto=format&fit=crop`;
export const IMAGES = {
  lobby: U('photo-1566073771259-6a8506099945'), pool: U('photo-1571896349842-33c89424de2d'),
  spa: U('photo-1544161515-4ab6ce6db874'), restaurant: U('photo-1414235077428-338989a2e8c0'),
  deluxe: U('photo-1611892440504-42a792e24d32'), suite: U('photo-1582719478250-c89cae4dc85b'),
  family: U('photo-1590490360182-c33d57733427'), royal: U('photo-1578683010236-d716f9a3f461'),
  room2: U('photo-1591088398332-8a7791972843'), room3: U('photo-1618773928121-c32242e63f39')
};
export const dummySettings = {
  hotelName: 'The Royal Orchid Palace', tagline: 'Timeless luxury, royal hospitality',
  about: 'A luxury palace hotel blending royal heritage with modern comfort — a grand marble lobby, award-winning fine dining, a serene spa and an infinity pool overlooking the city.',
  heroImage: IMAGES.lobby, address: '12 Palace Road, MG Road, Bengaluru, Karnataka 560001',
  phone: '+91 98765 43210', email: 'stay@royalorchidpalace.com',
  mapUrl: 'https://www.google.com/maps?q=MG+Road+Bengaluru',
  gallery: [IMAGES.lobby, IMAGES.pool, IMAGES.spa, IMAGES.restaurant, IMAGES.deluxe, IMAGES.suite, IMAGES.royal, IMAGES.family]
};
export const dummyRoomTypes = [
  { _id:'d1', slug:'deluxe-king-room', name:'Deluxe King Room', description:'Elegant king room with city views, marble bathroom and handcrafted furnishings.', price:4500, capacity:2, beds:'1 King Bed', size:'380 sq.ft.', amenities:['Free WiFi','AC','Smart TV','Mini Bar','Tea/Coffee','Room Service'], images:[IMAGES.deluxe, IMAGES.room2], featured:true },
  { _id:'d2', slug:'premium-suite', name:'Premium Suite', description:'Spacious suite with separate living area, soaking tub and panoramic views.', price:8500, capacity:3, beds:'1 King Bed + Sofa Bed', size:'620 sq.ft.', amenities:['Free WiFi','AC','Living Room','Bathtub','Mini Bar','Breakfast Included'], images:[IMAGES.suite, IMAGES.room3], featured:true },
  { _id:'d3', slug:'royal-palace-suite', name:'Royal Palace Suite', description:'Our signature suite — private terrace, dining area, butler service and opulent interiors.', price:18000, capacity:4, beds:'2 King Beds', size:'1100 sq.ft.', amenities:['Private Terrace','Butler Service','Jacuzzi','Dining Area','Breakfast Included','Airport Pickup'], images:[IMAGES.royal, IMAGES.lobby], featured:true },
  { _id:'d4', slug:'family-room', name:'Family Room', description:'Comfortable family room with two beds, kids amenities and garden views.', price:6500, capacity:4, beds:'1 King + 1 Twin', size:'520 sq.ft.', amenities:['Free WiFi','AC','Smart TV','Kids Amenities','Room Service'], images:[IMAGES.family, IMAGES.room2] }
];
