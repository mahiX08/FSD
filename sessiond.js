//if your visits website for first time 
// print welcome for first time else print number of times user visited
const express = require("express");
const app = express();
const session=require("express-session");
app.use(session({secret:"mykey",resave:false,saveUninitialized:false,cookie:{maxAge:2000}}));


app.get("/",(req,res)=>{
    if(!req.session.visits){
        req.session.visits=1;
        res.send("hello user for 1st time")
    }
    else{
        req.session.visits++;
        res.send(`you visited website for ${req.session.visits} time`)
    }
})
app.listen(3000)