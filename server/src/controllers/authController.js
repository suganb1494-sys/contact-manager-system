import crypto from "crypto";
import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";
import { createToken } from "../utils/token.js";
import { env } from "../config/env.js";
const safe = (u) => ({
  id: u.id,
  name: u.name,
  email: u.email,
  avatar: u.avatar,
  role: u.role,
});
export async function register(req, res) {
  const user = await User.create(req.validated.body);
  res
    .status(201)
    .json({
      success: true,
      data: { token: createToken(user), user: safe(user) },
    });
}
export async function login(req, res) {
  const user = await User.findOne({ email: req.validated.body.email }).select(
    "+password",
  );
  if (!user || !(await user.comparePassword(req.validated.body.password)))
    throw new ApiError(401, "Invalid email or password");
  user.lastLoginAt = new Date();
  await user.save({ validateBeforeSave: false });
  res.json({
    success: true,
    data: { token: createToken(user), user: safe(user) },
  });
}
export function me(req, res) {
  res.json({ success: true, data: { user: safe(req.user) } });
}
export async function forgotPassword(req, res) {
  const user = await User.findOne({ email: req.body.email });
  let resetToken;
  if (user) {
    resetToken = crypto.randomBytes(32).toString("hex");
    user.passwordResetToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");
    user.passwordResetExpiresAt = new Date(Date.now() + 900000);
    await user.save({ validateBeforeSave: false });
  }
  res.json({
    success: true,
    message: "If the account exists, reset instructions were created",
    ...(env.isProduction ? {} : { data: { resetToken } }),
  });
}
export async function resetPassword(req, res) {
  const hash = crypto
    .createHash("sha256")
    .update(req.body.token || "")
    .digest("hex");
  const user = await User.findOne({
    passwordResetToken: hash,
    passwordResetExpiresAt: { $gt: new Date() },
  }).select("+passwordResetToken +passwordResetExpiresAt");
  if (!user) throw new ApiError(400, "Reset token is invalid or expired");
  user.password = req.body.password;
  user.passwordResetToken = undefined;
  user.passwordResetExpiresAt = undefined;
  await user.save();
  res.json({ success: true, message: "Password reset successful" });
}
