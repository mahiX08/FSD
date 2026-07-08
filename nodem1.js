//1.require mongoose
const mg=require("mongoose")
const validator=require("validator")
//2.Establish connection
mg.connect("mongodb://localhost:27017/mydb").then(()=>console.log("connection successfull")).catch((e)=>console.log("cannot connect",e));

//3.create schema
const sc=mg.Schema({
    sname:String,
    age:Number,
    pass:Boolean,
    doj:Date,
    division:Object,
    marks:Array
})

//4.Create model
mg.pluralize(null)
const student=new mg.model("student",sc)

async function created(){
        try{var s1=new student({
        sname:"Oliver",
        age:18,
        pass:true,
        doj:new Date("2025-05-26"),
        division:{dept:"SY1",class:"A4"},
        marks:[18,22,16]})
        var r=await s1.save()
        console.log("Inserted successfully")
        }
    catch(e){
        console.log("cannot insert data ",e)
    }
}
//created()
var sm=[{sname:"Henry",
        age:22,
        pass:false,
        doj:new Date(),
        division:{dept:"SY1",class:"A3"},
        marks:[23,24,18]},
        {sname:"Jency",
        age:16,
        pass:true,
        doj:new Date("2025-07-26"),
        division:{dept:"SY2",class:"B3"},
        marks:[18,21,20]},
        {sname:"Mary",
        age:38,
        pass:true,
        doj:new Date("2026-05-26"),
        division:{dept:"SY1",class:"A1"},
        marks:[12,28,18]},
        {
        sname:"peter",
        age:28,
        pass:false,
        doj:new Date("2025-08-21"),
        division:{dept:"SY1",class:"A2"},
        marks:[18,22,16]
        }]
/*class methods
1.insert mamy
2.findOne
3.find
4.updateOne
5.updateMany
6.deleteOne
7.deleteMany
8.countDocuments
9.findByIdAndUpdate
10.findByIdAndDelete*/

const createm=async()=>{
    try{
        var r1=await student.insertMany(sm)
        console.log("inserted many",r1)
    }
    catch(e)
    {
        console.log("cannot insert",e)
    }
}
//createm();
const operations=async()=>{
    try{
        var result=[];
        result.push(await student.findOne({sname:"Oliver"}))
        result.push(await student.find({age:{$gt:18}}))
        result.push(await student.updateOne({sname:"Oliver"},{$set:{pass:false}}))
        result.push(await student.updateMany({age:{$gt:18}},{$inc:{age:3}}))
        result.push(await student.findByIdAndUpdate("6a489655ca3fbfcd17d9924e",{$set:{sname:"john"}}))
        result.push(await student.countDocuments())
        result.push(await student.countDocuments({doj:new Date()}))
        result.push(await student.deleteOne({sname:"john"}))
        result.push(await student.deleteMany({age:{$lt:18}}))
        result.push(await student.findByIdAndDelete("6a489655ca3fbfcd17d9924e"))
        console.log("Result is:\n",result)
    }
    catch(e)
    {
        console.log("operations unsuccessful",e)
    }
}
operations()