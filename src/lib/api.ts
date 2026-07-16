const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL || "https://data-26.beczenithplace.com/api").replace(/\/+$/, "");

export async function postJson<T>(path: string, payload: unknown) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  const json = (await response.json().catch(() => null)) as
    | { data?: T; message?: string }
    | null;

  if (!response.ok) {
    throw new Error(json?.message || "Request failed");
  }

  return json?.data as T;
}
