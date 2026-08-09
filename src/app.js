const express = require("express");
const router = express.Router();
const app = express();
const cookieParser = require("cookie-parser");
// Parse JSON request bodies
app.use(cookieParser());
app.use(express.json());

// Import routes
const UserRoutes = require("../routes/UserRoutes");

// Register routes
app.use("/auth", UserRoutes);


module.exports = app;