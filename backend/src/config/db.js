import mongoose from "mongoose";
import env from "./_env.config.js";

const connectDB = async () => {
  try {
    await mongoose.connect(env.mongo_uri);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

export default connectDB;
