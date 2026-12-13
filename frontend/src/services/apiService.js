import BASE_URL from "../api";

export const notifyUnauthorized = () => {
  window.dispatchEvent(new Event("nekakultur:unauthorized"));
};

export const apiFetch = async (endpoint, method = "GET", body = null) => {
  const token = localStorage.getItem("token");
  const headers = {};

  if (body !== null) {
    headers["Content-Type"] = "application/json";
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers,
    body: body === null ? undefined : JSON.stringify(body),
  });

  if (response.status === 401) {
    notifyUnauthorized();
  }

  return response.json();
};