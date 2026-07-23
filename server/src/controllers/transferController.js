import { parse } from "csv-parse/sync";
import { stringify } from "csv-stringify/sync";
import Contact from "../models/Contact.js";
import ApiError from "../utils/ApiError.js";
export async function importContacts(req, res) {
  if (!req.file) throw new ApiError(400, "CSV file required");
  let rows;
  try {
    rows = parse(req.file.buffer, {
      columns: true,
      skip_empty_lines: true,
      trim: true,
    });
  } catch {
    throw new ApiError(400, "Invalid CSV file");
  }
  let imported = 0,
    skipped = 0;
  const errors = [];
  for (let index = 0; index < rows.length; index++) {
    const row = rows[index];
    try {
      await Contact.create({
        userId: req.user.id,
        firstName: row.firstName || row.name,
        lastName: row.lastName || "",
        email: row.email || "",
        phone: row.phone,
        company: row.company || "",
        jobTitle: row.jobTitle || "",
        notes: row.notes || "",
        isFavorite: String(row.isFavorite).toLowerCase() === "true",
        source: "csv-import",
      });
      imported++;
    } catch (error) {
      skipped++;
      errors.push({
        row: index + 2,
        message:
          error.code === 11000 ? "Duplicate email" : "Invalid contact data",
      });
    }
  }
  res.json({
    success: true,
    data: { total: rows.length, imported, skipped, errors },
  });
}
export async function exportContacts(req, res) {
  const rows = await Contact.find({ userId: req.user.id })
    .sort("normalizedName")
    .lean();
  const csv = stringify(
    rows.map((x) => ({
      firstName: x.firstName,
      lastName: x.lastName,
      email: x.email,
      phone: x.phone,
      alternatePhone: x.alternatePhone,
      company: x.company,
      jobTitle: x.jobTitle,
      notes: x.notes,
      isFavorite: x.isFavorite,
    })),
    { header: true },
  );
  res.type("text/csv").attachment("contacts.csv").send(csv);
}
