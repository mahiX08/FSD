const express=require("express")
const app=express()
const cors=require("cors")
//1.require mongoose
const mg=require("mongoose");

app.use(cors())
app.use(express.json())
mg.connect("mongodb://localhost:27017/mydb")
.then(()=>console.log("connection successfull"))
.catch((e)=>console.log("cannot connect",e));
const sc=mg.Schema({
    username:{type:String,require:true},
    password:{type:String,require:true,minlength:8,maxlength:16}
    })

mg.pluralize(null)
const person=mg.model("person",sc)

app.post("/signup",async(req,res)=>
{
    try{
        var un=req.body.un;
        var pwd=req.body.pw;
        var u1=new user({username:un,password:pwd})
        var r=await u1.save();
        console.log("insert success ",r)
        res.send(`<h1>${un} is saved to mydb</h1>`)
    }
    catch(e){
        console.log("data is not inserted ",e)
        res.send(`<h1>insertion failed</h1>`)
    }
})
app.listen(4000)