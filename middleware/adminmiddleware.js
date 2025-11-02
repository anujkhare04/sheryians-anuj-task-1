const UserModel = require("../model/usermodel");
const jwt = require("jsonwebtoken"); 

module.exports.adminMiddleware = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token)
      return res.status(401).json({ message: "token not found unauthorised" });

    const decodeData = jwt.verify(token, process.env.JWT_SECRET_KEY);
    if (!decodeData) return res.status(403).json({ message: "invalid token" });
    req.userId = decodeData.id;

    const user = await UserModel.findById(req.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.role !== "admin")
      return res.status(403).json({ message: "Access denied. Admins only" });

   next();

  }catch (error) {
  console.error("Admin middleware error:", error); // 👈 full log
  return res.status(500).json({
    message: "Internal server error",
    error: error.message || error,
  });
}
};