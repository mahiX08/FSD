const express = require("express");
const app = express();

function fun(req,res,next){
    console.log("hello world");
    next();
}
// app.use(fun);
app.get("/",(req,res)=>{
    res.send("<h1>Home Page</h1>")
});
app.get("/about",fun,(req,res)=>{
    res.send("<h1>About Page</h1>")
});
app.listen(5002,()=>{
    console.log("server started")
})