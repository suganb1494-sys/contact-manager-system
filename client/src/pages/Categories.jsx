import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Pencil, Plus, Trash2 } from "lucide-react";
import api from "../api";
export default function Categories() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "", color: "#4f46e5" });
  const [edit, setEdit] = useState(null);
  const load = useCallback(async () => {
    try {
      const response = await api.get("/categories");
      setItems(response.data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to load categories");
    }
  }, []);
  useEffect(() => {
    load();
  }, [load]);
  const save = async (event) => {
    event.preventDefault();
    try {
      edit
        ? await api.put(`/categories/${edit}`, form)
        : await api.post("/categories", form);
      setForm({ name: "", color: "#4f46e5" });
      setEdit(null);
      toast.success("Category saved");
      await load();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to save");
    }
  };
  const remove = async (id) => {
    if (!confirm("Delete category? Contacts will become uncategorized."))
      return;
    try {
      await api.delete(`/categories/${id}`);
      toast.success("Category deleted");
      await load();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to delete category");
    }
  };
  return (
    <>
      <h1 className="text-3xl font-bold">Categories</h1>
      <p className="text-slate-500 mt-1 mb-6">
        Group contacts for quick filtering.
      </p>
      <div className="grid lg:grid-cols-[360px_1fr] gap-5">
        <form onSubmit={save} className="card p-5 self-start">
          <h2 className="font-bold mb-4">{edit ? "Edit" : "New"} category</h2>
          <label>
            <span className="label">Name</span>
            <input
              className="field"
              required
              value={form.name}
              onChange={(event) =>
                setForm({ ...form, name: event.target.value })
              }
            />
          </label>
          <label className="block mt-4">
            <span className="label">Color</span>
            <input
              className="h-11 w-full"
              type="color"
              value={form.color}
              onChange={(event) =>
                setForm({ ...form, color: event.target.value })
              }
            />
          </label>
          <button className="btn btn-primary w-full mt-4">
            <Plus size={17} />
            Save category
          </button>
        </form>
        <div className="card p-3">
          {items.map((category) => (
            <div
              key={category._id}
              className="flex items-center gap-3 p-4 border-b last:border-0"
            >
              <span
                className="w-4 h-4 rounded-full"
                style={{ background: category.color }}
              />
              <strong className="flex-1">{category.name}</strong>
              <button
                aria-label={`Edit ${category.name}`}
                onClick={() => {
                  setEdit(category._id);
                  setForm({ name: category.name, color: category.color });
                }}
              >
                <Pencil size={18} />
              </button>
              <button
                aria-label={`Delete ${category.name}`}
                className="text-rose-500"
                onClick={() => remove(category._id)}
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
          {!items.length && (
            <p className="text-center text-slate-400 py-12">
              Create your first category.
            </p>
          )}
        </div>
      </div>
    </>
  );
}
