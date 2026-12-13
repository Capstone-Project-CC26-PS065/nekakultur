const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();

if (import.meta.env.PROD && !configuredApiUrl) {
  throw new Error("VITE_API_URL harus diatur pada environment frontend.");
}

const API = (configuredApiUrl || "http://localhost:5000").replace(/\/+$/, "");

export default API;
