import mongoose from 'mongoose'
const userSchema=new mongoose.Schema({
  username:{
    type:String,
    required:true,
    unique:true,
    lowercase:true,
  },
  email:{
    type:String,
    required:true,
    lowercase:true,
    unique:true,
  },
  password:{
    type:String,
    required:[true,"password is required"]
  }
},{timestamps:true}//Mongoose will add two properties of Date type to your schema i.e. createdAt and updatedAt
)
export const User=mongoose.model("User",userSchema)