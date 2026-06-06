const express = require('express');
const app = express();
const path = require("path");
const mongoose = require('mongoose')
const Service = require("./models/service.js");



 app.set("view engine" , "ejs");
app.set ("views" , path.join(__dirname , "views"));
app.use(express.urlencoded({extended: true}));

 const MONGO_URL = 'mongodb://127.0.0.1:27017/ServiceHub';


 main()
 .then(() =>{
    console.log("connection to Db")
 })
 .catch(err =>{
    console.log(err);
 })
 async function  main() {
    await mongoose.connect(MONGO_URL);
 }


app.get("/" , (req, res) =>{
     res.send("  hi , I am root ")
    console.log(" server is working");
});

 // index
 app.get("/service" , async  (req, res) =>{
    let  allservice = await  Service.find({});
    res.render("services/index.ejs" , {allservice});
 });


 //show 
 app.get("/service/:id" , async (req, res) =>{
   let {id }= req.params;
     const service = await Service.findById(id);
      res.render("services/show.ejs" , {service});

 });
app.listen(8080 , () =>{
    console.log("server is listing to port 8080");
})

