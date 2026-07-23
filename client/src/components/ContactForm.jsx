import { useEffect, useState } from "react";
const empty = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  company: "",
  jobTitle: "",
  address: "",
  notes: "",
  birthday: "",
  category: null,
  favorite: false,
};
export default function ContactForm({ initial, categories, onSave, onClose }) {
  const [data, setData] = useState(empty);
  useEffect(
    () =>
      setData(
        initial
          ? {
              ...empty,
              ...initial,
              category: initial.category?._id || initial.category,
              birthday: initial.birthday?.slice(0, 10) || "",
            }
          : empty,
      ),
    [initial],
  );
  const set = (e) =>
    setData({
      ...data,
      [e.target.name]:
        e.target.type === "checkbox"
          ? e.target.checked
          : e.target.value || null,
    });
  return (
    <div className="fixed inset-0 z-40 bg-black/40 grid place-items-center p-4">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave(data);
        }}
        className="card w-full max-w-2xl max-h-[92vh] overflow-auto p-6"
      >
        <div className="flex justify-between mb-5">
          <h2 className="text-xl font-bold">
            {initial ? "Edit" : "New"} contact
          </h2>
          <button type="button" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            ["firstName", "First name *"],
            ["lastName", "Last name"],
            ["email", "Email"],
            ["phone", "Phone *"],
            ["company", "Company"],
            ["jobTitle", "Job title"],
            ["birthday", "Birthday"],
          ].map(([n, l]) => (
            <label key={n}>
              <span className="label">{l}</span>
              <input
                className="field"
                name={n}
                type={
                  n === "email" ? "email" : n === "birthday" ? "date" : "text"
                }
                required={n === "firstName" || n === "phone"}
                value={data[n] || ""}
                onChange={set}
              />
            </label>
          ))}
          <label>
            <span className="label">Category</span>
            <select
              className="field"
              name="category"
              value={data.category || ""}
              onChange={set}
            >
              <option value="">Uncategorized</option>
              {categories.map((c) => (
                <option value={c._id} key={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label className="sm:col-span-2">
            <span className="label">Address</span>
            <input
              className="field"
              name="address"
              value={data.address}
              onChange={set}
            />
          </label>
          <label className="sm:col-span-2">
            <span className="label">Notes</span>
            <textarea
              className="field"
              rows="3"
              name="notes"
              value={data.notes}
              onChange={set}
            />
          </label>
          <label className="flex gap-2 items-center">
            <input
              type="checkbox"
              name="favorite"
              checked={data.favorite}
              onChange={set}
            />{" "}
            Mark as favorite
          </label>
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary">Save contact</button>
        </div>
      </form>
    </div>
  );
}
