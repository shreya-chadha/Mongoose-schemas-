import mongoose from 'mongoose'
const orderItemSchema=new mongoose.Schema({
  productId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Product"
  },
  quantity:{
    type:Number,
    required:true

  }
})
const orderSchema=new mongoose.Schema({
  status:{
    type:String,
    enum:["cancelled","pending","delivered"],
    default:"pending"
  },
  orderItems:{
    type:[orderItemSchema]
  },
  price:{
    type:Number,
    required:true
  },
  customer:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  },
  address:{
    type:String,
    required:true
  }
},{timestamps:true})
export const Order=mongoose.model("Order",orderSchema)