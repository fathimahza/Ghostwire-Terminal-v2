import type { AiContext } from "../types/game";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export class ApiError extends Error {
  readonly status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
    this.name = "ApiError";
  }
}

function mergeHeaders(init: RequestInit): Record<string, string> {
  const headers: Record<string, string> = {};
  if (!init.headers) return headers;
  if (init.headers instanceof Headers) {
    init.headers.forEach((value, key) => {
      headers[key] = value;
    });
  } else if (Array.isArray(init.headers)) {
    for (const [key, value] of init.headers) {
      headers[key] = value;
    }
  } else {
    Object.assign(headers, init.headers);
  }
  return headers;
}

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem("gw_token");
  const headers = mergeHeaders(init);
  if (token) headers.Authorization = `Bearer ${token}`;
  if (init.body && !headers["Content-Type"]) { headers["Content-Type"] = "application/json"; }

  const res = await fetch(`${API_URL}${path}`, { ...init, headers });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new ApiError(body || res.statusText, res.status);
  }
  if (res.status === 204) return undefined as T;
  const ct = res.headers.get("content-type") ?? "";
  if (ct.includes("application/json")) return (await res.json()) as T;
  return (await res.text()) as unknown as T;
}

export async function authLogin(username: string, password: string) {
  return apiRequest<{ token: string; user: { id: string; username: string } }>(
    "/auth/login",
    { method: "POST", body: JSON.stringify({ username, password }) },
  );
}

export async function authRegister(
  username: string,
  email: string,
  password: string,
) {
  return apiRequest<{ token: string; user: { id: string; username: string } }>(
    "/auth/register",
    {
      method: "POST",
      body: JSON.stringify({ username, email, password }),
    },
  );
}

export async function authMe() {
  return apiRequest<{ user: { id: string; username: string } }>("/auth/me");
}

export async function saveGet() {
  return apiRequest<{
    state: string | null;
    lastActive: string | null;
  }>("/save");
}

export async function savePost(state: string) {
  return apiRequest<{ ok: boolean }>("/save", {
    method: "POST",
    body: JSON.stringify({ state }),
  });
}

export async function aiChat(
  message: string,
  ctx: AiContext,
  signal?: AbortSignal,
): Promise<Response> {
  const token = localStorage.getItem("gw_token");
  const res = await fetch(`${API_URL}/ai/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({ message, ...ctx }),
    signal,
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new ApiError(body || res.statusText, res.status);
  }
  return res;
}
