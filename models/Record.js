import mongoose from "mongoose";

const recordSchema = new mongoose.Schema({
    amount : { type:Number,required:true },
    type: { type:String,enum:["income","expense"],required:true},
    category : {type:String,required:true},
    date : {type:Date,default:Date.now},
    note : String,
    user : {type:mongoose.Schema.ObjectId,ref:"User"},
},{ timestamps:true });

const recordModel = mongoose.model("Record",recordSchema);
export default recordModel;