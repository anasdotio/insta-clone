import env from "../config/_env.config.js";
import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken";

const generateToken = (user) => {
  const payload = {
    id: user._id,
  };
  return jwt.sign(payload, env.jwt_secret, { expiresIn: "4h" });
};

export const registerUser = async (req, res, next) => {
  try {
    const existingUser = await userModel.findOne({ email: req.body.email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const newUser = await userModel.create(req.body);
    if (!newUser) {
      return res.status(400).json({ message: "Failed to create user" });
    }

    const token = generateToken(newUser);

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 4 * 60 * 60 * 1000, // 4 hours
    });

    const data = {
      id: newUser._id,
      username: newUser.username,
      email: newUser.email,
      token: token,
    };

    return res
      .status(201)
      .json({ message: "User registered successfully", data });
  } catch (err) {
    next(err);
  }
};

export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = generateToken(user);

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 4 * 60 * 60 * 1000, // 4 hours
    });

    const data = {
      id: user._id,
      username: user.username,
      email: user.email,
      token: token,
    };

    return res
      .status(200)
      .json({ message: "User logged in successfully", data });
  } catch (err) {
    next(err);
  }
};

export const getMe = async (req, res, next) => {
  try {
    const user = await userModel.findById(req.user.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const data = {
      id: user._id,
      username: user.username,
      email: user.email,
      bio: user.bio,
      profilePicture: user.profilePicture,
    };

    return res.status(200).json({ message: "User fetched successfully", data });
  } catch (err) {
    next(err);
  }
};
