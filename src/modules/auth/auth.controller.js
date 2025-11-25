import catchAsync from "../../utils/catchAsync.js";
import * as authService from "./auth.service.js";

/**
 * Register a new user
 */
export const register = catchAsync(async (req, res) => {
  const result = await authService.registerUser(req.body);

  res.status(201).json({
    success: true,
    message: "User registered successfully",
    data: result,
  });
});

/**
 * Login user
 */
export const login = catchAsync(async (req, res) => {
  const result = await authService.loginUser(req.body);

  res.status(200).json({
    success: true,
    message: "Login successful",
    data: result,
  });
});

/**
 * Refresh access token
 */
export const refreshToken = catchAsync(async (req, res) => {
  const { refreshToken } = req.body;
  const tokens = await authService.refreshAccessToken(refreshToken);

  res.status(200).json({
    success: true,
    message: "Token refreshed successfully",
    data: { tokens },
  });
});

/**
 * Logout user
 */
export const logout = catchAsync(async (req, res) => {
  await authService.logoutUser(req.user.id);

  res.status(200).json({
    success: true,
    message: "Logout successful",
  });
});
