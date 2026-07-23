import mongoose from "mongoose";
import bcrypt from "bcryptjs";
const schema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 80,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
      index: true,
    },
    password: { type: String, required: true, minlength: 8, select: false },
    avatar: { type: String, default: null },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    passwordResetToken: { type: String, select: false },
    passwordResetExpiresAt: { type: Date, select: false },
    lastLoginAt: Date,
  },
  { timestamps: true, versionKey: false },
);
schema.pre("save", async function () {
  if (this.isModified("password"))
    this.password = await bcrypt.hash(this.password, 12);
});
schema.methods.comparePassword = function (value) {
  return bcrypt.compare(value, this.password);
};
export default mongoose.model("User", schema);
