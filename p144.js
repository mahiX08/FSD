const express = require("express");
const app = express();
app.use(express.urlencoded({extended:true}));
app.get("/",(req,res)=>{
    res.send(`<form action="/check" method="post">
        username:<input type="text" name="un"><br>
        password:<input type="password" name="pw"><br>
        <input type= "submit" value="check">
        </form>`)
})

function f1(req,res,next){
    if(req.body.un=="admin")
    {
        next()
    }
    else{
        res.send("<h1 style='color:red'>warning invalid user</h1>")
    }
}
function f2(req,res,next){
    res.send("<h1>welcome...admin</h1>")
}
app.post("/check",f1,f2,(req,res)=>{});
app.listen(5003,()=>{
    console.log("server started")
})