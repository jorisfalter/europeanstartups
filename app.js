//jshint esversion:6

const express = require("express");
const bodyParser = require("body-parser")
const request = require("request")

const app = express();

app.use(express.static("public"))

app.use(bodyParser.urlencoded({extended:true}));

app.listen(process.env.PORT || 3000, function(){
  console.log(new Date().getHours() + ":" + new Date().getMinutes())
})


app.get("/",function(req,res){
  res.sendfile(__dirname + "/index.html")
})
