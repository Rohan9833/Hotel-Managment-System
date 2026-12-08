const mongoose = require('mongoose');
const BookingSchema = new mongoose.Schema({guest:{type:mongoose.Schema.Types.ObjectId,ref:'Guest',required:true},room:{type:mongoose.Schema.Types.ObjectId,ref:'Room'},roomType:{type:mongoose.Schema.Types.ObjectId,ref:'RoomType'},checkIn:{type:Date,required:true},checkOut:{type:Date,required:true},adults:{type:Number,default:2},children:{type:Number,default:0},totalAmount:{type:Number,default:0},advancePaid:{type:Number,default:0},balancePending:{type:Number,default:0},status:{type:String,enum:['Booked','Checked-In','Checked-Out','Cancelled'],default:'Booked'},source:{type:String,default:'Walk-in'},notes:String}, { timestamps: true });

BookingSchema.pre('save', function(next){ this.balancePending=Math.max(0,(this.totalAmount||0)-(this.advancePaid||0)); next(); });
module.exports = mongoose.model('Booking', BookingSchema);
