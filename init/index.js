const mongoose = require("mongoose");
const initdata = require("./data.js");
const Service = require("../models/service.js")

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


 const  initDB = async () => {
     await Service.deleteMany({});
     await Service.insertMany(initdata.data);
     console.log("data was initialized")

 }
 initDB();