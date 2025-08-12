// src/utils/auth.js
export function setToken(token) {
  if (!token) return;
  localStorage.setItem("dodo_token", token);
}

export function getToken() {
  return localStorage.getItem("dodo_token");
}

export function removeToken() {
  localStorage.removeItem("dodo_token");
}

export async function fetchWithAuth(path, opts = {}) {
  const url = `${process.env.REACT_APP_API_URL}${path}`;
  const token = getToken();
  const headers = opts.headers || {};
  if (token) headers["Authorization"] = `Bearer ${token}`;
  const res = await fetch(url, { ...opts, headers, credentials: "include" });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    const body = text ? JSON.parse(text || "{}") : {};
    const err = new Error(body.error || `HTTP ${res.status}`);
    err.status = res.status;
    throw err;
  }
  return await res.json();
}
