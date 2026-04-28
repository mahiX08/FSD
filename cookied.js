const express = require("express");
const app = express();
const cp=require("cookie-parser")

app.use(cp());
app.get("/",(req,res)=>{
    res.cookie("fname","mahi")
    res.cookie("lname","kadia")
    res.cookie("rollno",130,{expires:new Date(Date.now()+5000)})
    res.cookie("marks",20,{maxAge:2000})
    res.cookie("rollno",5);//update
    res.clearCookie("lname")

    res.send(`${req.cookies.lname}<br>${req.cookies.fname}`)
});

app.get("/about",(req,res)=>{
    res.send(req.cookies);
})
app.listen(3000)