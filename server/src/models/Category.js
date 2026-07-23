import mongoose from "mongoose";
const schema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      immutable: true,
      index: true,
    },
    name: { type: String, required: true, trim: true, maxlength: 40 },
    normalizedName: { type: String, required: true, lowercase: true },
    color: { type: String, default: "#6366F1", match: /^#[0-9A-Fa-f]{6}$/ },
    description: { type: String, trim: true, maxlength: 250, default: "" },
  },
  { timestamps: true, versionKey: false },
);
schema.pre("validate", function () {
  this.normalizedName = this.name?.trim().toLowerCase();
});
schema.index({ userId: 1, normalizedName: 1 }, { unique: true });
export default mongoose.model("Category", schema);
