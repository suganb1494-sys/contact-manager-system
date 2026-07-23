import Category from "../models/Category.js";
import ApiError from "../utils/ApiError.js";
export async function ensureOwnedCategory(categoryId, userId) {
  if (!categoryId) return null;
  const item = await Category.findOne({ _id: categoryId, userId });
  if (!item) throw new ApiError(400, "Category does not belong to this user");
  return item;
}
