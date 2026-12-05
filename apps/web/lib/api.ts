const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export class ApiError extends Error {}

/** Typed fetch helper with Khmer error messages. */
export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${BASE}/api${path}`, {
      ...init,
      headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    });
  } catch {
    throw new ApiError("មិនអាចភ្ជាប់ទៅម៉ាស៊ីនបម្រើបានទេ សូមពិនិត្យអ៊ីនធឺណិត រួចព្យាយាមម្តងទៀត");
  }
  if (!res.ok) {
    let msg = "មានបញ្ហា សូមព្យាយាមម្តងទៀត";
    try {
      const body = (await res.json()) as { error?: string };
      if (body.error) msg = body.error;
    } catch {}
    throw new ApiError(msg);
  }
  return (await res.json()) as T;
}
