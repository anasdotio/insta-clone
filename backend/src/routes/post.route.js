import { Router } from "express";
import multer from "multer";

const storage = multer.memoryStorage();
const upload = multer({ storage });

import * as postController from "../controller/post.controller.js";
import authenticate from "../middlewares/auth.middleware.js";
const router = Router();

router.post(
  "/",
  authenticate,
  upload.single("image"),
  postController.createPost,
);

router.get("/", authenticate, postController.getPosts);
router.get("/feed", authenticate, postController.getFeed);

router.get("/:id", authenticate, postController.getPostById);

router.delete("/:id", authenticate, postController.deletePost);

router.post("/:postId/like", authenticate, postController.likePost);
export default router;
