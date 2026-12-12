import express from "express";
import dotenv from "dotenv/config";
import mongoose from "mongoose";
import todo from "./todo_schema.js";

const app=express();
app.use(express.urlencoded({extended:true}));
app.set('view engine','ejs');


app.use(express.static("public"));
app.get("/", async (req, res) => {
  try {
    const todos = await todo.find();
    res.render("home", { todos });
  } catch (e) {
    console.error("GET / failed:", e);
    res.status(500).send("Server Error");
  }
});

app.post("/todo", async (req, res) => {
  try {
    await todo.create({
      title: req.body.title?.trim(),
      description: req.body.description?.trim(),
    });
    res.redirect("/");
  } catch (e) {
    console.error("POST /todo failed:", e);
    res.status(500).send("Server Error");
  }
});

app.post("/todo/:id",async (req,res)=>{
try{
   await todo.findByIdAndUpdate(req.params.id,{
    title:req.body.title?.trim(),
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


const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGODB_URI).then(()=>{
    console.log("Connected with database");
    app.listen(PORT,()=>{});
}).catch((e)=>{
     console.log(`Erros:${e}`);
});
