import { useCallback, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import {
  Download,
  Eye,
  Plus,
  Search,
  Star,
  Trash2,
  Upload,
  Pencil,
} from "lucide-react";
import api from "../api";
import ContactForm from "../components/ContactForm";
import ContactDetails from "../components/ContactDetails";
import { usePreferences } from "../context/PreferencesContext";
export default function Contacts({ favorites = false }) {
  const { preferences } = usePreferences();
  const [data, setData] = useState({ items: [], total: 0, pages: 1 });
  const [cats, setCats] = useState([]);
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);
  const [show, setShow] = useState(false);
  const file = useRef();
  const load = useCallback(
    () =>
      api
        .get("/contacts", {
          params: { q, category, favorite: favorites || undefined, page },
        })
        .then((r) => setData(r.data)),
    [q, category, favorites, page],
  );
  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [load]);
  useEffect(() => {
    api.get("/categories").then((r) => setCats(r.data));
  }, []);
  const save = async (body) => {
    try {
      editing
        ? await api.put(`/contacts/${editing._id}`, body)
        : await api.post("/contacts", body);
      toast.success("Contact saved");
      setShow(false);
      setEditing(null);
      load();
    } catch (e) {
      toast.error(e.response?.data?.message || "Unable to save");
    }
  };
  const del = async (id) => {
    if (
      preferences.confirmDelete &&
      !confirm("Permanently delete this contact?")
    )
      return;
    await api.delete(`/contacts/${id}`);
    toast.success("Contact deleted");
    load();
  };
  const toggle = async (id) => {
    await api.patch(`/contacts/${id}/favorite`);
    load();
  };
  const imp = async (e) => {
    if (!e.target.files[0]) return;
    const fd = new FormData();
    fd.append("file", e.target.files[0]);
    try {
      const r = await api.post("/contacts/import/csv", fd);
      toast.success(`Imported ${r.data.imported}; skipped ${r.data.skipped}`);
      load();
    } catch (x) {
      toast.error(x.response?.data?.message || "Import failed");
    }
    e.target.value = "";
  };
  const exp = async () => {
    const r = await api.get("/contacts/export/csv", { responseType: "blob" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(r.data);
    a.download = "contacts.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  };
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-sm text-indigo-600 font-semibold">CONTACTS</p>
          <h1 className="text-3xl font-bold">
            {favorites ? "Favorites" : "All contacts"}
          </h1>
          <p className="text-slate-500 mt-1">
            {data.total} contact{data.total === 1 ? "" : "s"}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <input
            hidden
            type="file"
            accept=".csv,text/csv"
            ref={file}
            onChange={imp}
          />
          <button
            className="btn btn-ghost"
            onClick={() => file.current.click()}
          >
            <Upload size={17} />
            Import
          </button>
          <button className="btn btn-ghost" onClick={exp}>
            <Download size={17} />
            Export
          </button>
          <button
            className="btn btn-primary"
            onClick={() => {
              setEditing(null);
              setShow(true);
            }}
          >
            <Plus size={18} />
            Add contact
          </button>
        </div>
      </div>
      <div className="card p-4 mb-4 flex flex-col sm:flex-row gap-3">
        <label className="relative flex-1">
          <Search className="absolute left-3 top-3 text-slate-400" size={18} />
          <input
            className="field pl-10"
            placeholder="Search name, phone, email, or company…"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPage(1);
            }}
          />
        </label>
        <select
          className="field sm:w-52"
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All categories</option>
          {cats.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full text-left min-w-175">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              {["Contact", "Phone", "Company", "Category", "Actions"].map(
                (x) => (
                  <th key={x} className="px-5 py-3">
                    {x}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {data.items.map((c) => (
              <tr key={c._id} className="border-t hover:bg-slate-50/70">
                <td className={`px-5 ${preferences.compact ? "py-2" : "py-4"}`}>
                  <button className="text-left" onClick={() => setViewing(c)}>
                    <p className="font-semibold">
                      {c.firstName} {c.lastName}
                    </p>
                    <p className="text-sm text-slate-500">{c.email}</p>
                  </button>
                </td>
                <td className="px-5">{c.phone}</td>
                <td className="px-5">{c.company || "—"}</td>
                <td className="px-5">
                  {c.category ? (
                    <span
                      className="text-sm rounded-full px-2.5 py-1"
                      style={{
                        background: `${c.category.color}18`,
                        color: c.category.color,
                      }}
                    >
                      {c.category.name}
                    </span>
                  ) : (
                    "—"
                  )}
                </td>
                <td className="px-5">
                  <div className="flex gap-3">
                    <button aria-label="View" onClick={() => setViewing(c)}>
                      <Eye size={18} />
                    </button>
                    <button
                      aria-label="Favorite"
                      onClick={() => toggle(c._id)}
                      className={
                        c.favorite ? "text-amber-500" : "text-slate-400"
                      }
                    >
                      <Star
                        size={18}
                        fill={c.favorite ? "currentColor" : "none"}
                      />
                    </button>
                    <button
                      aria-label="Edit"
                      onClick={() => {
                        setEditing(c);
                        setShow(true);
                      }}
                    >
                      <Pencil size={18} />
                    </button>
                    <button
                      aria-label="Delete"
                      className="text-rose-500"
                      onClick={() => del(c._id)}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!data.items.length && (
          <p className="text-center py-16 text-slate-400">
            No contacts match your view.
          </p>
        )}
      </div>
      {data.pages > 1 && (
        <div className="flex justify-center gap-3 mt-5">
          <button
            className="btn btn-ghost"
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Previous
          </button>
          <span className="py-3 text-sm">
            Page {page} of {data.pages}
          </span>
          <button
            className="btn btn-ghost"
            disabled={page === data.pages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      )}
      {show && (
        <ContactForm
          initial={editing}
          categories={cats}
          onSave={save}
          onClose={() => setShow(false)}
        />
      )}{" "}
      {viewing && (
        <ContactDetails
          contact={viewing}
          onClose={() => setViewing(null)}
          onEdit={() => {
            setEditing(viewing);
            setViewing(null);
            setShow(true);
          }}
        />
      )}
    </>
  );
}
