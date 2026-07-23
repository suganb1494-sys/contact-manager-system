import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";
const safe = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  avatar: user.avatar,
  role: user.role,
});
export async function getProfile(req, res) {
  res.json({ success: true, data: { user: safe(req.user) } });
}
export async function updateProfile(req, res) {
  const user = await User.findByIdAndUpdate(
    req.user.id,
    { name: req.body.name, email: req.body.email },
    { new: true, runValidators: true },
  );
  res.json({ success: true, data: { user: safe(user) } });
}
export async function changePassword(req, res) {
  const user = await User.findById(req.user.id).select("+password");
  if (!(await user.comparePassword(req.body.currentPassword)))
    throw new ApiError(400, "Current password is incorrect");
  user.password = req.body.newPassword;
  await user.save();
  res.json({ success: true, message: "Password changed" });
}
export async function uploadAvatar(req, res) {
  if (!req.file) throw new ApiError(400, "Profile image required");
  const user = await User.findByIdAndUpdate(
    req.user.id,
    { avatar: `/uploads/${req.file.filename}` },
    { new: true },
  );
  res.json({ success: true, data: { user: safe(user) } });
}
