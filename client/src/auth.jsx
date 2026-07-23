import { createContext, useContext, useEffect, useState } from "react";
import api from "./api";
const C = createContext();
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("user") || "null"),
  );
  const [loading, setLoading] = useState(!!localStorage.getItem("token"));
  useEffect(() => {
    if (!loading) return;
    api
      .get("/auth/me")
      .then((r) => save(r.data.user))
      .catch(() => logout())
      .finally(() => setLoading(false));
  }, []);
  const save = (u) => {
    setUser(u);
    localStorage.setItem("user", JSON.stringify(u));
  };
  const login = async (data, mode = "login") => {
    const r = await api.post(`/auth/${mode}`, data);
    localStorage.setItem("token", r.data.token);
    save(r.data.user);
  };
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setLoading(false);
  };
  return (
    <C.Provider value={{ user, loading, login, logout, setUser: save }}>
      {children}
    </C.Provider>
  );
}
export const useAuth = () => useContext(C);
