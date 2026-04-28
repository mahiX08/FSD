const express = require("express");
const app = express();
app.get("/day/:day",(req,res)=>{
    //res.send(req.params);
    res.send(`today is ${req.params.day}`)
});
app.get("/month/:month",(req,res)=>{
    //res.send(req.params);
    res.send(`month is ${req.params.month}`)
});
app.get("/month/:month/day/:day",(req,res)=>{
    //res.send(req.params);
    res.send(`today is ${req.params.day} of month ${req.params.month}`)
});
app.get("/day",(req,res)=>{
    res.send(req.query)
});
app.listen(3000,()=>console.log("server started"));