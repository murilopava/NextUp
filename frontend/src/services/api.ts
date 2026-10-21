const API_URL = import.meta.env.VITE_API_URL;

export async function api<T>(
  path: string,
  method = "GET",
  body?: unknown,
): Promise<T> {
  const token = localStorage.getItem("nextup:token");

  const headers: Record<string, string> = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => null);

  if (!res.ok) {
    if (res.status === 401 && token) {
      localStorage.removeItem("nextup:token");
      window.location.assign("/login");
    }
    throw new Error(data?.error ?? data?.message ?? "Erro inesperado");
  }

  return data as T;
}
