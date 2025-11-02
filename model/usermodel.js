const mongoose = require("mongoose");
const userSchema = new mongoose.Schema(
  {
    userName: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    fullName: {
     firstName:{
      type:String,
      required:true,
     },
     middleName:{
      type:String,
     },
     lastName:{
      type:String,
      required:true,
     }
    },
    password: {
      type: String,
      required: true,
    },
  role:{
    type:String,
    enum:["user","admin"],
    required:true,
    default:"user"
  }
  },
  {
    timestamps: true,
  }
);

const UserModel = mongoose.model("UserModel",userSchema)

module.exports = UserModel;