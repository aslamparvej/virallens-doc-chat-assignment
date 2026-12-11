import { Request, Response } from "express";

import {
  registerUser,
  loginUser,
  generateAccessToken,
} from "../services/auth/auth.service.js";
import { env } from "../config/env.js";
import User from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { registerSchema, loginSchema } from "../validators/auth.validator.js";

const COOKIE_NAME = "v1_token";
const cookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

const setAuthCookie = (res: Response, token: string) => {
  res.cookie(COOKIE_NAME, token, cookieOptions);
};

const sanitizeUser = (user: {
  _id: unknown;
  name: string;
  email: string;
  isVerified: boolean;
}) => ({
  id: String(user._id),
  name: user.name,
  email: user.email,
  isVerified: user.isVerified,
});


export const register = asyncHandler(
  async (req: Request, res: Response) => {
    const parsed = registerSchema.safeParse(req.body);

    if (!parsed.success) {
      throw new ApiError(
        400,
        "Invalid registration details",
        parsed.error.flatten()
      );
    }

    const user = await registerUser(parsed.data);

    const token = generateAccessToken(user._id.toString());

    setAuthCookie(res, token);

    res.status(201).json({
      success: true,
      message: "Account created successfully",
      data: {
        user: sanitizeUser(user),
      },
    });
  }
);

export const login = asyncHandler(
  async (req: Request, res: Response) => {
    const parsed = loginSchema.safeParse(req.body);

    if (!parsed.success) {
      throw new ApiError(
        400,
        "Invalid login details",
        parsed.error.flatten()
      );
    }

    const user = await loginUser(parsed.data);

    const token = generateAccessToken(user._id.toString());

    setAuthCookie(res, token);

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        user: sanitizeUser(user),
      },
    });
  }
);

export const logout = asyncHandler(
  async (_req: Request, res: Response) => {
    res.clearCookie(COOKIE_NAME, {
      httpOnly: true,
      secure: env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  }
);

export const getCurrentUser = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.user?.id) {
      throw new ApiError(401, "Authentication required");
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    res.status(200).json({
      success: true,
      data: {
        user: sanitizeUser(user),
      },
    });
  }
);