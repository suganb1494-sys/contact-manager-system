import { useRef, useState } from "react";
import toast from "react-hot-toast";
import api, { assetUrl } from "../api";
import { useAuth } from "../auth";
export default function Profile() {
  const { user, setUser } = useAuth();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [pw, setPw] = useState({ currentPassword: "", newPassword: "" });
  const file = useRef();
  const profile = async (e) => {
    e.preventDefault();
    try {
      const r = await api.put("/profile", { name, email });
      setUser(r.data.user);
      toast.success("Profile updated");
    } catch (x) {
      toast.error(x.response?.data?.message || "Update failed");
    }
  };
  const password = async (e) => {
    e.preventDefault();
    try {
      await api.post("/profile/password", pw);
      setPw({ currentPassword: "", newPassword: "" });
      toast.success("Password changed");
    } catch (x) {
      toast.error(x.response?.data?.message || "Unable to change password");
    }
  };
  const avatar = async (e) => {
    const fd = new FormData();
    fd.append("image", e.target.files[0]);
    const r = await api.post("/profile/avatar", fd);
    setUser(r.data.user);
    toast.success("Photo updated");
  };
  return (
    <>
      <h1 className="text-3xl font-bold mb-6">Profile</h1>
      <div className="grid lg:grid-cols-2 gap-5">
        <form onSubmit={profile} className="card p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 rounded-full bg-indigo-100 overflow-hidden grid place-items-center text-2xl font-bold">
              {user.avatar ? (
                <img
                  className="w-full h-full object-cover"
                  src={assetUrl(user.avatar)}
                />
              ) : (
                user.name[0]
              )}
            </div>
            <div>
              <input
                hidden
                type="file"
                accept="image/png,image/jpeg,image/webp"
                ref={file}
                onChange={avatar}
              />
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => file.current.click()}
              >
                Upload photo
              </button>
              <p className="text-xs text-slate-400 mt-2">
                JPG, PNG or WebP · max 2 MB
              </p>
            </div>
          </div>
          <label className="block mb-4">
            <span className="label">Name</span>
            <input
              className="field"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label className="block mb-5">
            <span className="label">Email</span>
            <input
              className="field"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <button className="btn btn-primary">Save profile</button>
        </form>
        <form onSubmit={password} className="card p-6 self-start">
          <h2 className="font-bold text-lg mb-5">Change password</h2>
          <label className="block mb-4">
            <span className="label">Current password</span>
            <input
              className="field"
              type="password"
              required
              value={pw.currentPassword}
              onChange={(e) =>
                setPw({ ...pw, currentPassword: e.target.value })
              }
            />
          </label>
          <label className="block mb-5">
            <span className="label">New password</span>
            <input
              className="field"
              type="password"
              minLength="8"
              required
              value={pw.newPassword}
              onChange={(e) => setPw({ ...pw, newPassword: e.target.value })}
            />
          </label>
          <button className="btn btn-primary">Change password</button>
        </form>
      </div>
    </>
  );
}
