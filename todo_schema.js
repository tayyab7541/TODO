import mongoose from "mongoose";
import { type } from "node:os";
import { title } from "node:process";

const TODO=new mongoose.Schema({
    title:{
        type:String,
        default:"ToDo",
        trim:true
    },
    description:{
        type:String,
        default:"Web Application Development",
        trim:true
    },
    date:{
        type:Date,
        default:Date.now,
        trim:true
    },
});

const todo = mongoose.model('todo',TODO,"TODO");
export default todo;