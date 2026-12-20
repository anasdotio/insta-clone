import { Router } from "express";
import * as authController from "../controller/auth.controller.js";
import authenticate from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/register", authController.registerUser);
router.post("/login", authController.loginUser);
/**
 * @route GET /api/auth/get-me
 * @desc Get the currently authenticated user's information
 * @access Private
 */
router.get("/get-me", authenticate, authController.getMe);

export default router;
