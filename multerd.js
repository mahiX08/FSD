const express=require("express")
const app=express()
const multer=require("multer");
// const upload=multer({"dest":"./single"});

app.use(express.static(__dirname,{"index":"multerd.html"}));
const store=multer.diskStorage({destination:"single",filename:(req,file,cb)=>{cb(null,"LJU-"+file.originalname)}})
var upload=multer({storage:store,limits:{fileSize:1024}})
app.post("/upload",upload.single("myfile"),(req,res)=>{
    // console.log(req.file)
    if(req.file)
        if(req.fileSize<1024){
        {res.send(`${req.file.originalname} file uploaded successfully`)}}
        else{
            res.send("too large file")
        }
    else
        res.send("no file")

})

app.listen(4000)