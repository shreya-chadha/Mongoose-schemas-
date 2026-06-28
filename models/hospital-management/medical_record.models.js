import mongoose from "mongoose"
const medicalRecordSchema=new mongoose.Schema({
  patient:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Patient",
    required:true
  },
  diagnosis:{
    type:String,
    required:true
  },
  symptoms:[
    {type:String}
  ],
  treatment:{
    name:String,
    required:true
  },
  medicine:[{
    name:String,
    dosage:String,
    duration:String
  }],
  doctor:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Doctor"
  },
  hospital:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Hospital"
  },
  visitDate:{
    type:Date,
    default:Date.now
  }
},{timestamps:true})
export const MedicalRecord=mongoose.model("MedicalRecord",medicalRecordSchema)