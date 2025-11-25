import { Router } from "express";
import * as authController from "./auth.controller.js";
import validateRequest from "../../middlewares/validateRequest.js";
import { authenticate } from "../../middlewares/authMiddleware.js";
import {
  registerSchema,
  loginSchema,
  refreshTokenSchema,
} from "./auth.validators.js";

const router = Router();

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user
 * @access  Public
 */
router.post(
  "/register",
  validateRequest(registerSchema),
  authController.register
);

/**
 * @route   POST /api/auth/login
 * @desc    Login user
 * @access  Public
 */
router.post("/login", validateRequest(loginSchema), authController.login);

/**
 * @route   POST /api/auth/refresh
 * @desc    Refresh access token
 * @access  Public
 */
router.post(
  "/refresh",
  validateRequest(refreshTokenSchema),
  authController.refreshToken
);

/**
 * @route   POST /api/auth/logout
 * @desc    Logout user
 * @access  Private
 */
router.post("/logout", authenticate, authController.logout);

export default router;
