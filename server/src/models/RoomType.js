const mongoose = require('mongoose');
const RoomTypeSchema = new mongoose.Schema({name:{type:String,required:true},slug:{type:String,unique:true,lowercase:true},description:String,price:{type:Number,required:true},capacity:{type:Number,default:2},beds:String,size:String,amenities:[String],images:[String],showOnWebsite:{type:Boolean,default:true},featured:{type:Boolean,default:false}}, { timestamps: true });


module.exports = mongoose.model('RoomType', RoomTypeSchema);
