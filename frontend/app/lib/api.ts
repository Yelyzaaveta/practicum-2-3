const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1337/api";

export async function fetchAPI(path: string, options?: RequestInit) {
  const url = new URL(path, API_URL);
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const defaultOptions: RequestInit = {
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  };

  return fetch(url.toString(), {
    ...defaultOptions,
    ...options,
  });
}

export async function login(email: string, password: string) {
  const res = await fetchAPI("/auth/local", {
    method: "POST",
    body: JSON.stringify({ identifier: email, password }),
  });
  return res.json();
}

export async function logout() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }
}

export async function getUser() {
  const res = await fetchAPI("/users/me");
  if (!res.ok) return null;
  return res.json();
}
