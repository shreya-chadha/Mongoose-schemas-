import mongoose from "mongoose"
import { subTodo } from "./sub_todo.models"
const toDoSchema=new mongoose.Schema({
  content:{
    type:String,
    required:true,
  },
  complete:{
    type:Boolean,
    default:false,
  },
  createdBy:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
  },
  subTodos:[
    {type:mongoose.Schema.Types.ObjectId,
    ref:subTodo,
  }
  ]

},{timestamps:true})
export const Todo=mongoose.model("Todo",toDoSchema)