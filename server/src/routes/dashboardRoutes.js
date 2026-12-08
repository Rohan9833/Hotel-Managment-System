const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Room = require('../models/Room');
const Payment = require('../models/Payment');
const Enquiry = require('../models/Enquiry');
const { protect } = require('../middleware/auth');
router.get('/', protect, async (req,res)=>{
  try {
    const start=new Date(); start.setHours(0,0,0,0); const end=new Date(); end.setHours(23,59,59,999);
    const monthStart=new Date(start.getFullYear(), start.getMonth(), 1);
    const [checkIns, checkOuts, occupied, vacant, totalRooms, payments, monthPayments, pending, newEnquiries, recentBookings] = await Promise.all([
      Booking.countDocuments({ checkIn:{ $gte:start,$lte:end }, status:{ $ne:'Cancelled' } }),
      Booking.countDocuments({ checkOut:{ $gte:start,$lte:end }, status:{ $ne:'Cancelled' } }),
      Room.countDocuments({ status:'Occupied' }), Room.countDocuments({ status:'Vacant' }), Room.countDocuments(),
      Payment.find({ date:{ $gte:start,$lte:end } }), Payment.find({ date:{ $gte:monthStart } }),
      Booking.aggregate([{ $match:{ status:{ $in:['Booked','Checked-In'] } } }, { $group:{ _id:null, total:{ $sum:'$balancePending' } } }]),
      Enquiry.countDocuments({ status:'New' }),
      Booking.find().populate('guest room roomType').sort({createdAt:-1}).limit(5)
    ]);
    const sum=a=>a.reduce((t,p)=>t+p.amount,0);
    res.json({ checkInsToday:checkIns, checkOutsToday:checkOuts, occupiedRooms:occupied, vacantRooms:vacant, totalRooms, incomeToday:sum(payments), incomeThisMonth:sum(monthPayments), pendingPayments:pending[0]?.total||0, newEnquiries, recentBookings });
  } catch(e){ res.status(500).json({message:e.message}); }
});
module.exports = router;
