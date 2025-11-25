import { z } from "zod";
import ApiError from "../utils/ApiError.js";

/**
 * Validate request using Zod schema
 * @param {Object} schema - Zod schema object with optional body, query, params
 */
const validateRequest = (schema) => {
  return (req, res, next) => {
    try {
      // Validate request body
      if (schema.body) {
        req.body = schema.body.parse(req.body);
      }

      // Validate query parameters
      if (schema.query) {
        req.query = schema.query.parse(req.query);
      }

      // Validate URL parameters
      if (schema.params) {
        req.params = schema.params.parse(req.params);
      }

      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errorMessages = error.errors.map((err) => ({
          field: err.path.join("."),
          message: err.message,
        }));

        return res.status(400).json({
          success: false,
          statusCode: 400,
          message: "Validation error",
          errors: errorMessages,
        });
      }

      next(new ApiError(500, "Internal server error"));
    }
  };
};

export default validateRequest;
