const express = require("express");
const router = express.Router();

const {
  registeradmin,
 
  loginadmin,
  registerUser,
  loginUser,
  logout,
  getalluser,
  forgetpassword,
  resetPassword,
} = require("../controller/auth.conroller");

const { adminMiddleware } = require("../middleware/adminmiddleware");


router.get("/getAlluser", adminMiddleware, getalluser);

router.post("/register", registerUser);
router.post("/login", loginUser);

router.post("/forgetpass", forgetpassword);

router.post("/resetpass/:token", resetPassword);

router.post("/logout", logout);

router.post("/registeradmin", registeradmin);
router.post("/loginadmin", loginadmin);

module.exports = router;
