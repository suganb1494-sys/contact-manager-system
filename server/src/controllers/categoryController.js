import Category from "../models/Category.js";
import Contact from "../models/Contact.js";
import ApiError from "../utils/ApiError.js";
export async function list(req, res) {
  res.json({
    success: true,
    data: await Category.find({ userId: req.user.id }).sort("name"),
  });
}
export async function create(req, res) {
  const item = await Category.create({
    ...req.validated.body,
    userId: req.user.id,
  });
  res.status(201).json({ success: true, data: item });
}
export async function update(req, res) {
  const item = await Category.findOne({
    _id: req.params.id,
    userId: req.user.id,
  });
  if (!item) throw new ApiError(404, "Category not found");
  Object.assign(item, req.validated.body);
  await item.save();
  res.json({ success: true, data: item });
}
export async function remove(req, res) {
  const item = await Category.findOne({
    _id: req.params.id,
    userId: req.user.id,
  });
  if (!item) throw new ApiError(404, "Category not found");
  await Contact.updateMany(
    { userId: req.user.id, categoryId: item.id },
    { $set: { categoryId: null } },
  );
  await item.deleteOne();
  res.status(204).end();
}
