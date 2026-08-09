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

  const token =  generatetoken(user._id);
  // send cookies
console.log("===========token===========");
  console.log(token);

   // send to cookies
    res.cookie("token", token, {
        httpOnly: true,
        sameSite: "lax",
        secure: false,
        maxAge: 24 * 60 * 60 * 1000,
    });
  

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

const loginUser = async (req , res) => {
  const {email , password} = req.body;
  const User = await userModel.findOne({email});

  // Exit user email
  if(!User){
    return res.status(400).json({
      message : "Invalid email "
    });
  }
    //comapre password  with database User
    const passwordvaild = await bcrypt.compare(password , User.password);
 
    if(!passwordvaild) {
      return res.status(400).json({
        message: "Invalid password"
      })
    }

    //Create Token

    const token = generatetoken(User._id);

    // send to cookies

    res.cookie("token" , token);

    //success response 

    res.status(200).json({
      message:" User loggedin successfully",
      user:{
        id: User._id,
        name: User.name,
        email: User.email,
        role: User.role,
      }
    })


  }
  /** 
 * @name logoutUser
 * @description clear token from user cookies and add 
 *@access Public
 */

const logoutUser = async (req, res) => {



    res.clearCookie("token");
    return res.status(200).json({
        success: true,
        message: "Logged out successfully"
    });
}


/**
 * @name Getme 
 * @description get the current logged in user delails
 * @access private
 */


  const getUser = async (req, res) =>{

    const userId = req.user.id;

    const user = await userModel.findById(userId);

     res.status(200).json({
        message: "User details fetched successfully",
        user: {
            id: user._id,
            fullName: user.fullName,
            email: user.email,
            role : user.role,
        }

    });

  }







module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  getUser,
};