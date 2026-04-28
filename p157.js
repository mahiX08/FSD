const express = require("express");
const app = express();
count=0;
app.get("/",(req,res)=>{
    res.send(`<form action="/login" method="get">
        username:<input type="text" name="un"><br>
        password:<input type="password" name="pw"><br>
        message:<textarea name="mn" placeholder="write something...."></textarea>
        <input type= "submit" value="check">
        </form>`)
});
app.get("/login",(req,res,next)=>{
    var data=req.query.mn;
    var arr=data.split("");
    for(i=0;i<arr.length;i++){
        if(arr[i]=="a"||arr[i]=="e"||arr[i]=="i"||arr[i]=="o"||arr[i]=="u")
        {
            count++
        }
    }
    next();
})
app.get("/login",(req,res)=>{
    res.send(`Username:${req.query.un}<br>
        password:${req.query.pw}<br>
        <a href="/message?v=">show vowels</a>`)
})
app.listen(5004,()=>{
    console.log("server started")
})


