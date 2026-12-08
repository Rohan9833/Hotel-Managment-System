# Hotel Website + Hotel Management System

A complete **MERN stack** project: a luxury public hotel website for visitors **plus** a login-protected admin panel where the owner manages both the website content and the physical hotel — all from one system, connected to one database.

**Dummy hotel used in seed data:** *The Royal Orchid Palace*, Bengaluru (all names, prices and images are dummy data — Unsplash photos).

## Features

### Public Website (visitors)
- Luxury home page with hero, about, amenities and featured rooms
- Rooms & Suites list and room detail pages (photos, price, amenities)
- Gallery, Location & Contact page with map
- Booking Enquiry form (saved to the admin panel as an Enquiry)
- The website looks complete even before the backend runs — public pages fall back to built-in dummy data if the API is unreachable

### Admin Panel (owner only, JWT login)
- **Dashboard** — today's check-ins/check-outs, occupied/vacant rooms, income today & this month, pending payments, new enquiries, recent bookings
- **Physical Rooms** — real room numbers (101, 102…), floor, type, status: Vacant / Occupied / Cleaning / Maintenance
- **Website Rooms (Room Types)** — photos, price, description, amenities, Show/Hide on website, Featured toggle
- **Bookings** — guest, room allotted, check-in/out dates, total amount, advance paid, auto balance, status (Booked / Checked-In / Checked-Out / Cancelled)
- **Guests** — name, mobile, email, address, ID proof type + number + photo URL, search
- **Payments** — payments per booking (Cash / UPI / Card / Bank Transfer)
- **Enquiries** — website enquiries with status workflow
- **Website Settings** — hotel name, tagline, hero image, about, address, phone, gallery — editing these updates the public website

## Tech Stack
- **Frontend:** React + Vite, React Router, Axios, plain CSS (Playfair Display + Jost, charcoal & gold luxury theme)
- **Backend:** Node.js, Express, Mongoose, JWT (`jsonwebtoken` + `bcryptjs`), CORS, Morgan, dotenv
- **Database:** MongoDB

## Project Structure
```
├── client/          # Vite + React frontend (public site + admin panel)
│   └── src/{pages,components,services,data}
├── server/          # Express + Mongoose API
│   └── src/{config,models,routes,middleware,utils,seed}
├── package.json     # root scripts to run both together
└── .env.example     # all required environment variables
```

## Setup

### 1. Environment variables
Copy the examples and fill in your own values:
```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```
`server/.env`: `PORT`, `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRE`, `CLIENT_URL`, and the seed admin (`ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`).
`client/.env`: `VITE_API_URL` (e.g. `https://palhotel3backend.vercel.app/api`).

### Production (deployed)
- Website: https://palhotel3.vercel.app
- API: https://palhotel3backend.vercel.app/api

These production URLs are the built-in defaults: if `VITE_API_URL` (client) or `CLIENT_URL` (server) is not set in the environment, the client calls the deployed backend and the server allows the deployed frontend. Setting the env variables overrides the defaults.

### 2. Install
```bash
npm run install-all
npm install   # root, for concurrently
```

### 3. Seed dummy data (hotel, rooms, guests, bookings, admin user)
Make sure MongoDB is running, then:
```bash
npm run seed
```

### 4. Run
```bash
npm run dev
```
- Website: http://localhost:5173
- API: http://localhost:5000/api/health

## Default Admin Login (from seed)
- **Email:** `admin@royalorchid.com`
- **Password:** `admin123`

Change these in `server/.env` before seeding for a real deployment.

## Main API Routes
| Route | Access | Purpose |
|---|---|---|
| `POST /api/auth/login` | Public | Admin/staff login |
| `GET /api/public/room-types` | Public | Rooms shown on website |
| `GET /api/public/settings`, `GET /api/public/gallery` | Public | Website content |
| `POST /api/public/enquiries` | Public | Booking enquiry form |
| `GET /api/dashboard` | Admin | Dashboard stats |
| `CRUD /api/room-types`, `/api/rooms`, `/api/bookings`, `/api/guests`, `/api/payments`, `/api/enquiries` | Admin | Full management |
| `GET/PUT /api/settings` | GET public / PUT admin | Website settings |
