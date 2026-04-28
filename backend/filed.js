const express = require("express");
const app = express();
const path=require("path")
app.use(express.static(path.join(__dirname,"../frontend"),{"index":"abc.html"}));
// app.get("/",(req,res)=>{
//     // res.sendFile(path.join(__dirname+"index.html"))
//     res.sendFile(__dirname+"index.html")
// });
app.listen(5003,()=>{
    console.log("server started")
})