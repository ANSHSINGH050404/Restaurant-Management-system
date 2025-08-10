import mongoose from "mongoose";


const UserSchema=mongoose.Schema({
    email:{
        type:String,
        unique:true,
           required:true,


    },
    username:{
        type:String,
        required:true,

    },
    password:{
        type:String,
        required:true,
        unique:true,
    }
});

const users=mongoose.model("users",UserSchema)

export default users