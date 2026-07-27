import { generateToken } from "../middleware/verifyJWT.js";
import userModel from "../model/user.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

export const signupAuth = async (req, res) => {
  try {
    const { fullName, email, password, phone, avatar, role, addresses } = req.body;


    if (!fullName || !email || !password || !phone) {
      return res.status(400).json({
        success: false,
        message: "All required fields are required"
      });
    }

    const existingUser = await userModel.findOne(
      { $or: [{ email }, { phone }] }
    );
    if (existingUser) return res.status(400).json({
      success: false,
      message: "User already exists"
    });

    // 2. Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);


    const newUser = {
      email,
      password: hashedPassword,
      avatar,
      fullName,
      phone,
      role,
      addresses
    }
    console.log(newUser);
    const user = await userModel.create(newUser)
    // 4. Generate JWT
    if (!user) return res.status(400).json("Try again later")
    generateToken(res, user);

    return res.status(201).json({
      success: true,
      message: "Signup successful",
      data: {
        fullName,
        email,
        phone,
        role, addresses
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const loginAuth = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("loginAuth",req.body);

    // Later:
    // Verify user
    const user = await userModel.findOne({ email }).select("+password");
    if (!user) return res.status(404).json("No user found")
console.log("user",user);


    // Compare password
    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.password
    );
    console.log("ispassword",isPasswordCorrect);
    
    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }
    // Generate JWT
    console.log("User",user);
    generateToken(res, user);
    console.log("token generated");
    
    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        email,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const logoutAuth = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    });

    return res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const currentUser = async (req, res) => {
  try {
    // req.user will come from auth middleware
    // const {user}=req.body;


    return res.status(200).json({
      success: true,
      user: req.user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};