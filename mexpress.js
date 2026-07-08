const express=require("express")
const app=express()
//1.require mongoose
const mg=require("mongoose");
const validator = require("validator");

//2.Establish connection
mg.connect("mongodb://localhost:27017/mydb").then(()=>console.log("connection successfull")).catch((e)=>console.log("cannot connect",e));

app.use(express.static(__dirname,{index:"eform.html"}))
//3.create schema
const sc=mg.Schema({
    username:{type:String,require:true},
    password:{type:String,require:true,minlength:8,maxlength:16}
    })

//4.Create model
mg.pluralize(null)
const user=mg.model("user",sc)

app.get("/signup",async(req,res)=>{
    try{
        var un=req.query.uname;
        var pwd=req.query.pw;
        var u1=new user({username:un,password:pwd})
        var r=await u1.save();
        console.log("insert success ",r)
        res.send(`<h1>${un} is saved to mydb</h1>`)
    }
    catch(e){
        console.log("data is not inserted ",e)
        res.send(`<h1>insertion failed</h1>`)
    }

}
)
app.listen(3030)