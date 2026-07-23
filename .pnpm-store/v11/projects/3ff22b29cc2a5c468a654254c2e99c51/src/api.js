import axios from "axios";
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  timeout: 15000,
});
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  if (config.params?.category) {
    config.params = { ...config.params, categoryId: config.params.category };
    delete config.params.category;
  }
  if (config.data && !(config.data instanceof FormData)) {
    const data = { ...config.data };
    if (Object.prototype.hasOwnProperty.call(data, "category")) {
      data.categoryId = data.category || null;
      delete data.category;
    }
    if (Object.prototype.hasOwnProperty.call(data, "favorite")) {
      data.isFavorite = Boolean(data.favorite);
      delete data.favorite;
    }
    if (typeof data.address === "string")
      data.address = {
        street: data.address,
        city: "",
        state: "",
        postalCode: "",
        country: "",
      };
    config.data = data;
  }
  return config;
});
const mapContact = (value) => {
  if (!value || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.map(mapContact);
  if (value.categoryId && !value.category) value.category = value.categoryId;
  if (Object.prototype.hasOwnProperty.call(value, "isFavorite"))
    value.favorite = value.isFavorite;
  if (value.address && typeof value.address === "object")
    value.address = [
      value.address.street,
      value.address.city,
      value.address.state,
      value.address.postalCode,
      value.address.country,
    ]
      .filter(Boolean)
      .join(", ");
  for (const key of ["items", "recentlyAdded", "recentlyUpdated"])
    if (value[key]) value[key] = mapContact(value[key]);
  return value;
};
api.interceptors.response.use(
  (response) => {
    if (
      response.data?.success &&
      Object.prototype.hasOwnProperty.call(response.data, "data")
    )
      response.data = mapContact(response.data.data);
    return response;
  },
  (error) => {
    if (
      error.response?.status === 401 &&
      !error.config?.url?.includes("/auth/login")
    ) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      location.href = "/login";
    }
    return Promise.reject(error);
  },
);
export const assetUrl = (path) =>
  path
    ? path.startsWith("http")
      ? path
      : `${(import.meta.env.VITE_API_URL || "/api").replace(/\/api$/, "")}${path}`
    : "";
export default api;
