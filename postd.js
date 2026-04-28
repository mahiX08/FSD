
const express = require("express");
const app = express();
app.use(express.urlencoded({"extended":true}))
app.get("/",(req,res)=>
{
    res.send(`<html>
        <body>
        <form method="post" action="/search">
        <input name="t1" type="text">
        <input name="t2" type="number">
        <input type="submit" value="search">
        </form></body></html>`)
});
app.post("/search",(req,res)=>{
    res.send(`name ${req.body.t1} <br> mobile ${req.body.t2}`)
    console.log(`name ${req.body.t1} <br> mobile ${req.body.t2}`)
})

app.listen(5000,()=>{
    console.log("server started")
})