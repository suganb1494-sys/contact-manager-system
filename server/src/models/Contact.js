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
    firstName: { type: String, required: true, trim: true, maxlength: 60 },
    lastName: { type: String, trim: true, maxlength: 60, default: "" },
    normalizedName: { type: String, required: true },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: 150,
      default: "",
    },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    normalizedPhone: { type: String, required: true },
    alternatePhone: { type: String, trim: true, maxlength: 30, default: "" },
    company: { type: String, trim: true, maxlength: 100, default: "" },
    jobTitle: { type: String, trim: true, maxlength: 100, default: "" },
    address: {
      street: { type: String, trim: true, maxlength: 150, default: "" },
      city: { type: String, trim: true, maxlength: 80, default: "" },
      state: { type: String, trim: true, maxlength: 80, default: "" },
      postalCode: { type: String, trim: true, maxlength: 20, default: "" },
      country: { type: String, trim: true, maxlength: 80, default: "" },
    },
    birthday: { type: Date, default: null },
    notes: { type: String, trim: true, maxlength: 2000, default: "" },
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      default: null,
    },
    isFavorite: { type: Boolean, default: false, index: true },
    image: { type: String, default: null },
    source: { type: String, enum: ["manual", "csv-import"], default: "manual" },
  },
  { timestamps: true, versionKey: false },
);
schema.pre("validate", function () {
  this.normalizedName = `${this.firstName || ""} ${this.lastName || ""}`
    .trim()
    .toLowerCase();
  this.normalizedPhone = (this.phone || "").replace(/\D/g, "");
});
schema.index(
  { userId: 1, email: 1 },
  {
    unique: true,
    partialFilterExpression: { email: { $type: "string", $gt: "" } },
  },
);
schema.index({ userId: 1, createdAt: -1 });
schema.index({ userId: 1, updatedAt: -1 });
schema.index({ userId: 1, categoryId: 1, normalizedName: 1 });
schema.index({ userId: 1, isFavorite: 1, normalizedName: 1 });
schema.index({ userId: 1, normalizedPhone: 1 });
export default mongoose.model("Contact", schema);
