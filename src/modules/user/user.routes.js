import { Router } from "express";
import * as userController from "./user.controller.js";
import { authenticate, authorize } from "../../middlewares/authMiddleware.js";

const router = Router();

/**
 * @route   GET /api/user/me
 * @desc    Get current user profile
 * @access  Private
 */
router.get("/me", authenticate, userController.getMe);

/**
 * @route   PUT /api/user/me
 * @desc    Update current user profile
 * @access  Private
 */
router.put("/me", authenticate, userController.updateMe);

/**
 * @route   GET /api/user/all
 * @desc    Get all users (Admin only)
 * @access  Private/Admin
 */
router.get(
  "/all",
  authenticate,
  authorize("ADMIN"),
  userController.getAllUsers
);

export default router;
