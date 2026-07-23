import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api";
export default function Recovery({ reset = false }) {
  const [p] = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState(p.get("token") || "");
  const [done, setDone] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post(
        reset ? "/auth/reset-password" : "/auth/forgot-password",
        reset ? { token, password } : { email },
      );
      setDone(true);
      toast.success(reset ? "Password changed" : "Request received");
    } catch (x) {
      toast.error(x.response?.data?.message || "Request failed");
    }
  };
  return (
    <main className="min-h-screen grid place-items-center p-5">
      <form onSubmit={submit} className="card p-7 w-full max-w-md">
        <h1 className="text-2xl font-bold">
          {reset ? "Set a new password" : "Reset your password"}
        </h1>
        <p className="text-slate-500 my-5">
          {done
            ? reset
              ? "Your password was updated. You can sign in now."
              : "If the address exists, reset instructions have been created."
            : reset
              ? "Enter the reset token and a strong new password."
              : "Enter the email address associated with your account."}
        </p>
        {!done &&
          (reset ? (
            <>
              <label className="block mb-4">
                <span className="label">Reset token</span>
                <input
                  className="field"
                  required
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                />
              </label>
              <label className="block mb-5">
                <span className="label">New password</span>
                <input
                  type="password"
                  minLength="8"
                  className="field"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </label>
            </>
          ) : (
            <label className="block mb-5">
              <span className="label">Email</span>
              <input
                type="email"
                className="field"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
          ))}
        {!done && <button className="btn btn-primary w-full">Continue</button>}
        <Link to="/login" className="block text-center text-indigo-600 mt-5">
          Back to sign in
        </Link>
      </form>
    </main>
  );
}
