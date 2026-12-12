import express from "express";
import dotenv from "dotenv/config";
import mongoose from "mongoose";
import todo from "./todo_schema.js";

const app=express();
app.use(express.urlencoded({extended:true}));
app.set('view engine','ejs');

app.use(express.static("public"));

app.get("/",async (req,res)=>{  //for root
    let todos=await todo.find();
    res.render("home",{todos});
});

/*app.get("/create",async(req,res)=>{
const object={
    title:req.body.title,
    description:req.body.description,
}
await todo.create(object);
res.json("Todo Created");
});
*/

app.post("/todo",async (req,res)=>{
      await todo.create({
    title: req.body.title?.trim(),
    description: req.body.description?.trim(),
  });
  res.redirect("/");
});


app.post("/todo/:id",async (req,res)=>{
try{
   await todo.findAndUpdate(req.params.id,{
    title:erq.body.title?.trim(),
    description:req.body.description?.trim()
   });
   res.redirect("/");
}
catch(e){
res.status(500).send("Server Error");
}
});
// Delete Todo
app.delete("/todo/:id", async (req, res) => {
  try {
    await todo.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});



mongoose.connect(process.env.MONGODB_URI).then(()=>{
    console.log("Connected with database");
    app.listen(process.env.port,()=>{});
}).catch((e)=>{
     console.log(`Erros:${e}`);
});
