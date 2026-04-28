const express = require("express");
const app = express();
const cp=require("cookie-parser")
app.use(cp());
app.use(express.urlencoded({"extended":True}));
app.use(express.static(__dirname,{"index"}))