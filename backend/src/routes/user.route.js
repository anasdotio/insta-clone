import { Router } from "express";
import * as userController from "../controller/user.controller.js";
import authenticate from "../middlewares/auth.middleware.js";
const router = Router();

router.get("/following", authenticate, userController.followingList);
router.post("/:id/follow", authenticate, userController.followUser);
router.get("/followers", authenticate, userController.followersList);
router.get("/", authenticate, userController.getAllUsers);

export default router;
