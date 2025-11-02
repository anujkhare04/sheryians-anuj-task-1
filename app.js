const express = require("express");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const authroutes=require('./routes/user.route')
dotenv.config();
const app = express();

app.use(express.json())

app.use(cookieParser());

app.use("/auth", authroutes);




module.exports = app;
