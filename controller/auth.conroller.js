const UserModel = require("../model/usermodel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sendmail = require("../service/mail.service");

  module.exports.registerUser = async (req, res) => {
    const { email, userName, fullName, password } = req.body;
    console.log(req.body);
    
    try {
      const isUserExisted = await UserModel.findOne({
        $or: [{ email }, { userName }],
      });
      if (isUserExisted) {
        return res.status(409).json({ message: "User already exists" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const registeredUser = await UserModel.create({
        userName,
        email,
        password: hashedPassword,
        fullName,
      });

      const token = jwt.sign(
        { id: registeredUser._id, email: registeredUser.email },
        process.env.JWT_SECRET_KEY
      );



      res.cookie("token", token);
      return res.json({
        message: "User registered successfully",
        registeredUser,
        token,
      });
        
     


    } catch (err) {
      return res.status(500).json({ message: "Server error", error: err.message });
    }
  };

module.exports.loginUser = async (req, res) => {
  const { email, password,userName} = req.body;
  //   console.log(req.body);
  const user = await UserModel.findOne({
    $or: [{ email },{userName}],
  });
  if (!user) {
    return res.json("user not found!");
  }
  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    return res.json("invalid credentials");
  }
  const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET_KEY);
  res.cookie("token", token);

  res.json({ message: "user logged in !", user, token });
};









  

module.exports.registeradmin = async (req, res) => {
  const { email, userName, fullName, password,role } = req.body;
  try {
    const isUserExisted = await UserModel.findOne({
      $or: [{ email }, { userName }],
    });
    
    if (isUserExisted) {
 
      return res.status(409).json({ message: "seller already exists" });

    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const registeredUser = await UserModel.create({
      userName,
      email,
      password: hashedPassword,
      fullName,
      role
    });

    const token = jwt.sign(
      { id: registeredUser._id, email: registeredUser.email },
      process.env.JWT_SECRET_KEY
    );
    res.cookie("token", token);
    return res.json({
      message: "Admin registered successfully",
      registeredUser,
      token,
    });
  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};
  
module.exports.loginadmin=async(req,res)=>{
   const { email, password } = req.body;
  //   console.log(req.body);
  const user = await UserModel.findOne({
    $or: [{ email }],
  });
  if (!user) {
    return res.json("seller not found!");
  }
  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    return res.json("invalid credentials");
  }
  const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET_KEY);
  res.cookie("token", token);

  res.json({ message: "Admin logged in !", user, token });
};

module.exports.logout = async (req, res) => {
  try {
    const token = req.cookies.token; 

    if (!token) {
      return res.status(404).json({
        message: "Token not found",
      });
    }

  
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

    
    const user = await UserModel.findOne({
       _id: decoded.id 
      });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.clearCookie("token");

    return res.json({
     message: `${user.role === "admin" ? "Admin" : "User"} logged out successfully`,
    });

    

  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

module.exports.forgetpassword = async (req, res) => {
  try {
    const { email } = req.body;
        
    

    
    if (!email) {
      return res.status(400).send({ message: "Please provide email" });
    }

    const checkUser = await UserModel.findOne({ email });

    if (!checkUser) {
      return res
        .status(400)
        .send({ message: "User not found please register" });
    }

    const token = jwt.sign({ email }, process.env.JWT_SECRET_KEY, {
      expiresIn: "1h",
    });

     
   await sendmail(
  email,
 
  `Click on this link to generate your new password ${process.env.CLIENTURL}/resetpass/${token}`,

);
   

    return res.status(200).send({
      message: "Password reset link send successfully on your gmail account",
    });

  } catch (error) {
    return res.status(500).send({ message: "Something went wrong" });
  }
};


module.exports.resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;
   

    if (!password) {
      return res.status(400).send({ message: "Please provide password" });
    }

    const decode = jwt.verify(token, process.env.JWT_SECRET_KEY);

    const user = await UserModel.findOne({ email: decode.email });

    const newhashPassword = await bcrypt.hash(password,10);

    if (!user) {
  return res.status(404).send({ message: "User not found or token invalid" });
}

    user.password = newhashPassword;
    await user.save();

    return res.status(200).send({ message: "Password reset successfully" });
  } catch (error) {
    return res.status(500).send({ message: "Something went wrong" });
  }
};

module.exports.getalluser = async (req, res) => {
  try {

   const users = await UserModel.find({role:"user"}).select("-password -__v");


    if (!users) {
      return res.status(400).send({ message: "Users not found" });
    }

    return res.status(200).send({ message: "Users found", users });
  } catch (error) {
    return res.status(500).send({ message: "Something went wrong" });
  }
};