import Contact from "../models/Contact.js";
import ApiError from "../utils/ApiError.js";
import { ensureOwnedCategory } from "../services/categoryService.js";
import { escapeRegex, pageValues } from "../utils/query.js";
const buildFilter = (req, forceSearch = false) => {
  const filter = { userId: req.user.id };
  const q = req.query.q?.trim();
  if (req.query.categoryId) filter.categoryId = req.query.categoryId;
  if (req.query.favorite === "true") filter.isFavorite = true;
  if (q || forceSearch) {
    const rx = new RegExp(escapeRegex(q || ""), "i");
    filter.$or = [
      { normalizedName: rx },
      { email: rx },
      { phone: rx },
      { normalizedPhone: rx },
      { company: rx },
    ];
  }
  return filter;
};
async function paged(req, res, forceSearch = false) {
  const { page, limit, skip } = pageValues(req.query);
  const filter = buildFilter(req, forceSearch);
  const sortField = ["createdAt", "updatedAt", "normalizedName"].includes(
    req.query.sort,
  )
    ? req.query.sort
    : "updatedAt";
  const direction = req.query.order === "asc" ? 1 : -1;
  const [items, total] = await Promise.all([
    Contact.find(filter)
      .populate("categoryId", "name color")
      .sort({ [sortField]: direction })
      .skip(skip)
      .limit(limit),
    Contact.countDocuments(filter),
  ]);
  res.json({
    success: true,
    data: { items, total, page, pages: Math.ceil(total / limit) },
  });
}
export const list = (req, res) => paged(req, res);
export const search = (req, res) => paged(req, res, true);
export async function getOne(req, res) {
  const item = await Contact.findOne({
    _id: req.params.id,
    userId: req.user.id,
  }).populate("categoryId", "name color");
  if (!item) throw new ApiError(404, "Contact not found");
  res.json({ success: true, data: item });
}
export async function create(req, res) {
  await ensureOwnedCategory(req.validated.body.categoryId, req.user.id);
  const item = await Contact.create({
    ...req.validated.body,
    userId: req.user.id,
  });
  res.status(201).json({ success: true, data: item });
}
export async function update(req, res) {
  await ensureOwnedCategory(req.validated.body.categoryId, req.user.id);
  const item = await Contact.findOne({
    _id: req.params.id,
    userId: req.user.id,
  });
  if (!item) throw new ApiError(404, "Contact not found");
  Object.assign(item, req.validated.body);
  await item.save();
  res.json({ success: true, data: item });
}
export async function remove(req, res) {
  const item = await Contact.findOneAndDelete({
    _id: req.params.id,
    userId: req.user.id,
  });
  if (!item) throw new ApiError(404, "Contact not found");
  res.status(204).end();
}
export async function toggleFavorite(req, res) {
  const item = await Contact.findOne({
    _id: req.params.id,
    userId: req.user.id,
  });
  if (!item) throw new ApiError(404, "Contact not found");
  item.isFavorite = !item.isFavorite;
  await item.save();
  res.json({ success: true, data: item });
}
export async function favorites(req, res) {
  req.query.favorite = "true";
  return paged(req, res);
}
export async function uploadImage(req, res) {
  if (!req.file) throw new ApiError(400, "JPEG, PNG, or WebP image required");
  const item = await Contact.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    { image: `/uploads/${req.file.filename}` },
    { new: true },
  );
  if (!item) throw new ApiError(404, "Contact not found");
  res.json({ success: true, data: item });
}
