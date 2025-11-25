import catchAsync from "../../utils/catchAsync.js";
import * as userService from "./user.service.js";

/**
 * Get current user profile
 */
export const getMe = catchAsync(async (req, res) => {
  const user = await userService.getCurrentUser(req.user.id);

  res.status(200).json({
    success: true,
    data: { user },
  });
});

/**
 * Get all users (Admin only)
 */
export const getAllUsers = catchAsync(async (req, res) => {
  const users = await userService.getAllUsers();

  res.status(200).json({
    success: true,
    data: { users },
  });
});

/**
 * Update current user profile
 */
export const updateMe = catchAsync(async (req, res) => {
  const user = await userService.updateUserProfile(req.user.id, req.body);

  res.status(200).json({
    success: true,
    message: "Profile updated successfully",
    data: { user },
  });
});
