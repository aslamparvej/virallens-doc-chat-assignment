import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import { env } from "../../config/env.js";
import User from "../../models/user.model.js";
import { ApiError } from "../../utils/ApiError.js";
import { RegisterInput, LoginInput } from "../../validators/auth.validator.js";

const SALT_ROUNDS = 12;

export const registerUser = async (input: RegisterInput) => {
  const { name, email, password } = input;

  const normalizedEmail = email.toLowerCase();
  const existingUser = await User.findOne({ email: normalizedEmail });

  if (existingUser) {
    throw new ApiError(409, "Email already registered");
  }

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

  try {
    const user = await User.create({
      name,
      email: normalizedEmail,
      password: hashedPassword,
    });

    return user;
  } catch (error: unknown) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      throw new ApiError(409, "Email already registered");
    }

    throw error;
  }
};

export const loginUser = async (input: LoginInput) => {
  const { email, password } = input;
  const user = await User.findOne({
    email: email.toLowerCase(),
  }).select("+password");

  if (!user) {
    throw new ApiError(401, "Invalid email or password");
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid email or password");
  }

  return user;
};

export const generateAccessToken = (userId: string) => {
  return jwt.sign({ sub: userId }, env.JWT_SECRET, { expiresIn: "7d" });
};
