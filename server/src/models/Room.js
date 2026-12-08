const mongoose = require('mongoose');
const RoomSchema = new mongoose.Schema({roomNumber:{type:String,required:true,unique:true},roomType:{type:mongoose.Schema.Types.ObjectId,ref:'RoomType'},floor:{type:Number,default:1},status:{type:String,enum:['Vacant','Occupied','Cleaning','Maintenance'],default:'Vacant'}}, { timestamps: true });


module.exports = mongoose.model('Room', RoomSchema);
