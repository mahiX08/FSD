const express = require("express");
const app = express();
app.use(express.urlencoded({"extended":true}));
app.get("/",(req,res)=>
{
    res.send(`<html>
        <body>
        <form method="post" action="/search">
        <textarea name="a1" placeholder="write something...."></textarea>
        <input type="submit" value="search">
        </form></body></html>`)
});
app.post("/search",(req,res)=>{
    var sen=req.body.a1.split(".");
    var output="";
    for(i=0;i<sen.length;i++)
    {
        output+=sen[i]+"<br>"
    }
    res.send(output);

})
app.listen(5001,()=>{
    console.log("server started")
})