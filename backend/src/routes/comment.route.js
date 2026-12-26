import { Router } from "express";
import authenticate from "../middlewares/auth.middleware.js";
import * as commentController from "../controller/comment.controller.js";

const router = Router();

router.post("/", authenticate, commentController.createComment);
router.get(
  "/post/:postId",
  authenticate,
  commentController.getCommentsByPostId,
);

export default router;
