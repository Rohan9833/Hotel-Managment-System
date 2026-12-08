const mongoose = require('mongoose');
const SettingSchema = new mongoose.Schema({hotelName:{type:String,default:'The Royal Orchid Palace'},tagline:String,about:String,heroImage:String,logo:String,address:String,phone:String,email:String,mapUrl:String,checkInTime:{type:String,default:'2:00 PM'},checkOutTime:{type:String,default:'11:00 AM'},socials:{instagram:String,facebook:String,twitter:String},gallery:[String]}, { timestamps: true });


module.exports = mongoose.model('Setting', SettingSchema);
