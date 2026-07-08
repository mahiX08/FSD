//1.require mongoose
const mg=require("mongoose");
const validator = require("validator");

//2.Establish connection
mg.connect("mongodb://localhost:27017/mydb").then(()=>console.log("connection successfull")).catch((e)=>console.log("cannot connect",e));

//3.create schema
const sc=mg.Schema({
    cname:{type:String,require:true,uppercase:true},
    password:{type:String,require:true,minlength:8,maxlength:16},
    gender:{type:String,trim:true,enum:["male","female","other"]},
    age:{type:Number,min:18,max:90},
    username:{type:String,match:/^[A-Za-z]+[0-9]+$/},
    dop:{type:Date,default:new Date()},
    email:{type:String,validate:[validator.isEmail,"invalid email"],required:true,unique:true},
    mobile:{type:String,validate:[(v)=>{var p=/^\+91[6-9]\d{9}$/
        return p.test(v)
    },"not indian mobile no."]}
    })

//4.Create model
mg.pluralize(null)
const customers=new mg.model("customers",sc)


async function created(){
        try{var s1=new customers({
            cname:"JD",
            password:"Jd1234567",
            gender:"male",
            age:23,
            username:"JDjd123",
            email:"jd@gmail.com"
        })
        var s2=new customers({
            cname:"JD",
            password:"Jd1234567",
            gender:"male",
            age:23,
            username:"JDjd123"
           
        })
        var r=await s1.save()
        var r1=await s2.save()
        console.log("Inserted successfully")
        }
    catch(e){
        console.log("cannot insert data ",e)
    }
}
created()