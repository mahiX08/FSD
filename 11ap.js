const express = require("express");
const app = express();
app.get("/", (req, res) => {
  // res.set("Content-Type", "text/html");
  // res.write("<h1>Hello World</h1>");
  // res.send("Hello World");
  res.send("<h1 style='color:blue'>Hello World</h1>");
});

app.get("/about",(req,res)=>{
  var contact={"no:":111111111,"email":"a@b.col"};
  res.send("contact"+JSON.stringify(contact));
});
// app.listen(PORT, SERVER,ALLOWED queue REQUEST)
app.listen(3000, "localhost", 200, () => {
  console.log("Server is running on port 3000");
});
