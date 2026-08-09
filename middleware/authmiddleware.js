const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");

const authUser = async (req, res, next) => {
   console.log("========== AUTH MIDDLEWARE ==========");
    console.log("Cookies:", req.cookies);

  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
        message: "Please login first"
    });
}
try{
const decoded = jwt.verify(
    token,
    process.env.JWT_SECRET
);
   req.user = decoded;
   next();
}catch(err){
    return res.status(401).json({
        message : "Invalid token"
    })
}
}

module.exports = authUser;