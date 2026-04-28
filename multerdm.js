const express=require("express")
const app=express()
const multer=require("multer");
const upload=multer({"dest":"multiple"});

app.use(express.static(__dirname,{"index":"multerd.html"}));
app.post("/upload",upload.array("myfile"),(req,res)=>{
    // console.log(req.file)
    if(!req.files)
        {res.send("no files selected")}
    else{
        res.type("text/html");
        for(i=0;i<req.files.length;i++){
            res.write(req.files[i].originalname+"uploaded successfully");
           
        }
         res.send();
    }

})

app.listen(4000)