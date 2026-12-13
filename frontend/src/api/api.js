const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();
const apiUrl = configuredApiUrl || (import.meta.env.DEV ? "http://localhost:5000" : "");

if (!apiUrl) {
  throw new Error("VITE_API_URL harus diatur pada environment frontend.");
}

const API = apiUrl.replace(/\/+$/, "");

export default API;
