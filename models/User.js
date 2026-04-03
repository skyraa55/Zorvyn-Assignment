import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name : { type:String,required:true},
    email : { type:String,unique:true,required:true},
    password : { type:String,required:true},
    role : {
        type : String,
        enum : ["viewer","analyst","admin"],
        default:"viewer"
    } ,
    isActive : {
        type:Boolean,
        default:true
    }
},{ timestamps:true });

const userModel = mongoose.model("User",userSchema);
export default userModel;