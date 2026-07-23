import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";
export async function authenticate(req, res, next) {
  const value = req.headers.authorization;
  if (!value?.startsWith("Bearer "))
    throw new ApiError(401, "Authentication required");
  try {
    const payload = jwt.verify(value.slice(7), env.jwtSecret);
    req.user = await User.findById(payload.sub);
    if (!req.user) throw new Error();
    next();
  } catch {
    throw new ApiError(401, "Invalid or expired token");
  }
}
