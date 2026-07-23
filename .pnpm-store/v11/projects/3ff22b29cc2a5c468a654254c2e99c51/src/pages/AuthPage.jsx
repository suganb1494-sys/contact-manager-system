import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import toast from "react-hot-toast";
import { BookUser } from "lucide-react";
import { useAuth } from "../auth";
export default function AuthPage({ register = false }) {
  const { user, login } = useAuth();
  const [data, setData] = useState({ name: "", email: "", password: "" });
  if (user) return <Navigate to="/" />;
  const submit = async (e) => {
    e.preventDefault();
    try {
      await login(data, register ? "register" : "login");
    } catch (x) {
      toast.error(x.response?.data?.message || "Unable to continue");
    }
  };
  return (
    <main className="min-h-screen grid lg:grid-cols-2">
      <section className="hidden lg:flex bg-[#191a31] text-white p-14 flex-col justify-between">
        <span className="flex items-center gap-3 font-bold text-2xl">
          <BookUser />
          Contactly
        </span>
        <div>
          <h1 className="text-5xl font-bold leading-tight">
            Every connection,
            <br />
            beautifully organized.
          </h1>
          <p className="text-slate-300 mt-5 max-w-md">
            A private, fast workspace for the people who matter to your life and
            business.
          </p>
        </div>
        <p className="text-sm text-slate-400">
          Secure by design · Available anywhere
        </p>
      </section>
      <section className="grid place-items-center p-6">
        <form onSubmit={submit} className="w-full max-w-sm">
          <h1 className="text-3xl font-bold">
            {register ? "Create your account" : "Welcome back"}
          </h1>
          <p className="text-slate-500 mt-2 mb-8">
            {register
              ? "Start organizing your contacts today."
              : "Sign in to access your contacts."}
          </p>
          {register && (
            <label className="block mb-4">
              <span className="label">Full name</span>
              <input
                className="field"
                required
                value={data.name}
                onChange={(e) => setData({ ...data, name: e.target.value })}
              />
            </label>
          )}
          <label className="block mb-4">
            <span className="label">Email</span>
            <input
              className="field"
              type="email"
              required
              value={data.email}
              onChange={(e) => setData({ ...data, email: e.target.value })}
            />
          </label>
          <label className="block mb-2">
            <span className="label">Password</span>
            <input
              className="field"
              type="password"
              required
              minLength="8"
              value={data.password}
              onChange={(e) => setData({ ...data, password: e.target.value })}
            />
          </label>
          {!register && (
            <div className="text-right mb-5">
              <Link to="/forgot-password" className="text-sm text-indigo-600">
                Forgot password?
              </Link>
            </div>
          )}
          <button className="btn btn-primary w-full">
            {register ? "Create account" : "Sign in"}
          </button>
          <p className="text-center text-sm mt-6">
            {register ? "Already registered?" : "New here?"}{" "}
            <Link
              className="text-indigo-600 font-semibold"
              to={register ? "/login" : "/register"}
            >
              {register ? "Sign in" : "Create account"}
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}
