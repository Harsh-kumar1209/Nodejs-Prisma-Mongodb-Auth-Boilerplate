import config from "../config/env.js";

/**
 * Global error handler middleware
 * Formats and sends error responses
 */
const errorHandler = (err, req, res, next) => {
  let { statusCode, message } = err;

  // Default to 500 Internal Server Error
  statusCode = statusCode || 500;
  message = message || "Internal Server Error";

  // Log error in development
  if (config.env === "development") {
    console.error("Error:", err);
  }

  // Prepare error response
  const response = {
    success: false,
    statusCode,
    message,
    ...(config.env === "development" && { stack: err.stack }),
  };

  // Handle specific error types
  if (err.name === "JsonWebTokenError") {
    response.statusCode = 401;
    response.message = "Invalid token";
  }

  if (err.name === "TokenExpiredError") {
    response.statusCode = 401;
    response.message = "Token expired";
  }

  if (err.code === "P2002") {
    // Prisma unique constraint error
    response.statusCode = 400;
    response.message = "A record with this value already exists";
  }

  if (err.code === "P2025") {
    // Prisma record not found
    response.statusCode = 404;
    response.message = "Record not found";
  }

  res.status(response.statusCode).json(response);
};

export default errorHandler;
