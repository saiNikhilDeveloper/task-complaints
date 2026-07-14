const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true,
        unique:true
    },

    mobile:{
        type:String
    },

    gender:{
        type:String
    },

    dob:{
        type:Date
    },

    password:{
        type:String,
        required:true
    },

    role:{
        type:String,
        enum:["employee","manager","admin"],
        default:"employee"
    }

},{timestamps:true});

module.exports=mongoose.model("User",userSchema);