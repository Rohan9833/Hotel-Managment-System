const mongoose = require('mongoose');
const GuestSchema = new mongoose.Schema({name:{type:String,required:true},mobile:{type:String,required:true},email:String,address:String,idProofType:{type:String,enum:['Aadhaar','PAN','Passport','Driving Licence','Other'],default:'Aadhaar'},idProofNumber:String,idProofUrl:String}, { timestamps: true });


module.exports = mongoose.model('Guest', GuestSchema);
