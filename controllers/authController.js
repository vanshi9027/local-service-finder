const userModel = require("../models/User.js");

const bcrypt = require("bcrypt");

const jwt = require("jsonwebtoken");

const generatetoken = require("../utils/generateToken.js");



/**
 * @name registerUser
 * @descrption regiter a new user expects username and eamil and password in the request
 * @access Public 
 */

const registerUser = async (req ,res) =>{
  const { name  , email, password ,role} = req.body;
  //1. check missing field

  if(!name || !email || !password){
    return res.status(400).json({
      message: " Please provide name email password"
    });
  }
  //2 check if user already exit
  // using finf method to access user in db
  const existUser = await userModel.findOne({
    $or :[{email}]// check based on email and password exit condation

  });

  if(existUser){
    return res.status(400).json({
      message : "Account already exits with this email address"
    });

  }



  // hash a password for sercurity
  const hash = await bcrypt.hash(password , 10);

  //3. create a new user

  const user =  await userModel.create({
    name,
    email,
    password : hash,
    role,


  });

  // generate JWT 

  const Token =  generatetoken(user._id);
  // send cookies

  res.cookie("token" , Token);
  

  //4 Success response
  res.status(201).json({
    message: "User registered successfully",
    user:{
      id: user._id,
      name: user.name,
      email: user.email,
      role : user.role,

    }
  })

}



module.exports = {
  registerUser,
};