const express = require("express");

const router = express.Router();

const {registerUser , loginUser, logoutUser} = require("../controllers/authController");
const { getUser} = require("../controllers/authController");
const authUser = require("../middleware/authmiddleware");
/**
 * @route POST /register
 * @descrption Register a new user
 * @access Public 
 * 
 */

router.post("/register" , registerUser);
/**
 * @route Get /login
 * @descrption login a user
 * @access Public 
 * 
 */

router.post("/login" , loginUser);

/**
 * @route Get /logout
 * @descrption logout a user
 * @access Public 
 * 
 */
router.get("/logout" , logoutUser);
/**
 * @route Get /getme
 * @descrption User 
 * @access Public 
 * 
 */

router.get("/getme" , authUser , getUser)

module.exports = router;