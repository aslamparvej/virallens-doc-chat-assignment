
import {
  Request,
  Response,
  NextFunction,
} from "express";

import { ApiError } from "../utils/ApiError.js";
import { env } from "../config/env.js";

export const errorMiddleware = (
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  const statusCode =
    error instanceof ApiError ? error.statusCode : 500;

  const message =
    error instanceof ApiError
      ? error.message
      : "Internal server error";

  if (statusCode >= 500) {
    console.error(error);
  }

  res.status(statusCode).json({
    success: false,
    message:
      env.NODE_ENV === "production" && statusCode >= 500
        ? "Internal server error"
        : message,
    ...(error instanceof ApiError && error.errors
      ? { errors: error.errors }
      : {}),
  });
};
