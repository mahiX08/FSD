const express=require("express")
const app=express()
app.set("view engine","ejs");
app.get("/",(req,res)=>{
    res.render("index",{"user":"mahi"});
})
app.listen(3000)