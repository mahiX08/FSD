const express = require("express");
const app = express();
const session=require("express-session");

app.use(session({secret:"mykey"}));
app.use(express.static(__dirname),{"index":"pb197.html"})

app.get("/savesessionpage",(req,res)=>{
    req.session.username=req.query.un;
    res.redirect("/fetchsession")
})
app.get("/fetchsession",(req,res)=>{})