import Contact from "../models/Contact.js";
export async function dashboard(req, res) {
  const userId = req.user._id;
  const [total, favorites, recentlyAdded, recentlyUpdated, categorySummary] =
    await Promise.all([
      Contact.countDocuments({ userId }),
      Contact.countDocuments({ userId, isFavorite: true }),
      Contact.find({ userId })
        .sort({ createdAt: -1 })
        .limit(5)
        .populate("categoryId", "name color"),
      Contact.find({ userId })
        .sort({ updatedAt: -1 })
        .limit(5)
        .populate("categoryId", "name color"),
      Contact.aggregate([
        { $match: { userId, categoryId: { $ne: null } } },
        { $group: { _id: "$categoryId", count: { $sum: 1 } } },
        {
          $lookup: {
            from: "categories",
            localField: "_id",
            foreignField: "_id",
            as: "category",
          },
        },
        { $unwind: "$category" },
        {
          $project: {
            name: "$category.name",
            color: "$category.color",
            count: 1,
          },
        },
      ]),
    ]);
  res.json({
    success: true,
    data: { total, favorites, recentlyAdded, recentlyUpdated, categorySummary },
  });
}
