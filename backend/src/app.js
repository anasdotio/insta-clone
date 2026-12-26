import express from "express";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import cors from "cors";
import multer from "multer";

import authRoutes from "./routes/auth.route.js";
import postRoutes from "./routes/post.route.js";
import userRoutes from "./routes/user.route.js";
import commentRoutes from "./routes/comment.route.js";

const app = express();

/**
 * @desc cors configuration
 */
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(morgan("dev"));
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/users", userRoutes);
app.use("/api/comments", commentRoutes);

/**
 * Health check endpoint
 * @route GET /api/health
 * @returns {object} 200 - Health status
 * @desc This endpoint is used to check the health of the application. It returns a JSON object with a status of "ok" if the application is running properly.
 */
app.get("/api/health", (req, res) => {
  return res.status(200).json({ status: "ok" });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  const status = err instanceof multer.MulterError ? 400 : 500;
  res.status(status).json({ message: err.message });
});

export default app;
