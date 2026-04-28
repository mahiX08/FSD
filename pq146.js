const express = require("express");
const app = express();
app.get("/home", (req, res) => {
  res.send("welcome to my home page");
});

app.get("/about",(req,res)=>{
  res.send("welcome to  about page");
});

app.get("/contact",(req,res)=>{
  res.send("welcome to  contact page");
});

app.get("/temp",(req,res)=>{
  res.send("welcome to temp page");
});

app.all(/\w*/,(req,res)=>{
    res.status(404).send("<h1 style='color:red'>page not found</h1>")
})
// app.listen(PORT, SERVER,ALLOWED queue REQUEST)
app.listen(3001, "localhost", 200, () => {
  console.log("Server is running on port 3001");
});
