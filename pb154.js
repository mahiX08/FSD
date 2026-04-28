const express = require("express");
const app = express();
var person=[{"name":"abc","height":180},
    {"name":"def","height":200},
    {"name":"mno","height":185}];
app.get("/", (req, res) => {
  
  res.send(person);
});
app.get("/sort", (req, res) => {
  person.sort((a,b)=>b.height-a.height);
  res.send(person)
});

app.all(/\w*/,(req,res)=>{
    res.status(404).send("<h1 style='color:red'>page not found</h1>")
})
// app.listen(PORT, SERVER,ALLOWED queue REQUEST)
app.listen(3002, "localhost", 200, () => {
  console.log("Server is running on port 3002");
});
