
import {
  Request,
  Response,
  NextFunction,
} from "express";

import jwt from "jsonwebtoken";
import { Types } from "mongoose";

import { env } from "../config/env.js";
import User from "../models/user.model.js";

import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const authenticate = asyncHandler(
  async (
    req: Request,
    _res: Response,
    next: NextFunction
  ) => {
    const token = req.cookies?.vl_token;

    if (!token) {
      throw new ApiError(401, "Authentication required");
    }

    let decoded: jwt.JwtPayload;

    try {
      const result = jwt.verify(token, env.JWT_SECRET);

      if (
        typeof result === "string" ||
        typeof result.sub !== "string" ||
        !Types.ObjectId.isValid(result.sub)
      ) {
        throw new Error("Invalid token payload");
      }

      decoded = result;
    } catch {
      throw new ApiError(401, "Invalid or expired token");
    }

    const user = await User.findById(decoded.sub).select("_id");

    if (!user) {
      throw new ApiError(401, "User no longer exists");
    }

    req.user = {
      id: user._id.toString(),
    };

    next();
  }
);
