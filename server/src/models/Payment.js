const mongoose = require('mongoose');
const PaymentSchema = new mongoose.Schema({booking:{type:mongoose.Schema.Types.ObjectId,ref:'Booking',required:true},amount:{type:Number,required:true},method:{type:String,enum:['Cash','UPI','Card','Bank Transfer'],default:'Cash'},date:{type:Date,default:Date.now},note:String}, { timestamps: true });


module.exports = mongoose.model('Payment', PaymentSchema);
