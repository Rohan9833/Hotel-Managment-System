const mongoose = require('mongoose');
const EnquirySchema = new mongoose.Schema({name:{type:String,required:true},mobile:String,email:String,checkIn:Date,checkOut:Date,roomType:String,guests:{type:Number,default:2},message:String,status:{type:String,enum:['New','Contacted','Converted','Closed'],default:'New'}}, { timestamps: true });


module.exports = mongoose.model('Enquiry', EnquirySchema);
