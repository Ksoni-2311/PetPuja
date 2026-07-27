import jwt from "jsonwebtoken";
import { cookieOptions } from "../utils/cookie.parser.js";
import userModel from '../model/user.model.js'

export const generateToken = (res, user) => {
  console.log("token");
  const token = jwt.sign(
    {
      userId: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
  console.log(token);
  
  res.cookie("token", token, cookieOptions);

  return token;
};

export const protect = async (req, res, next) => {
  try {
    const token = req.cookies?.token;
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    console.log("log",decoded.userId);
    const user = await userModel.findById(decoded.userId)
    console.log("user",user);
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }
    console.log("protect is working");
    
    req.user = user;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};