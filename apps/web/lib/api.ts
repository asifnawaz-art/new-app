import { siteConfig } from "./config";

export interface ApiError extends Error {
  status: number;
  details?: unknown;
}

interface FetchOptions extends Omit<RequestInit, "body"> {
  token?: string | null;
  body?: unknown;
  // For server-side rendering caching control
  revalidate?: number | false;
  tags?: string[];
}

export async function apiFetch<T>(
  path: string,
  opts: FetchOptions = {}
): Promise<T> {
  const { token, body, revalidate, tags, headers, ...rest } = opts;

  const finalHeaders: Record<string, string> = {
    Accept: "application/json",
    ...(headers as Record<string, string> | undefined),
  };
  if (body !== undefined) finalHeaders["Content-Type"] = "application/json";
  if (token) finalHeaders["Authorization"] = `Bearer ${token}`;

  const url = path.startsWith("http")
    ? path
    : `${siteConfig.apiUrl}${path.startsWith("/") ? path : `/${path}`}`;

  const init: RequestInit = {
    ...rest,
    headers: finalHeaders,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  };

  if (revalidate !== undefined || tags) {
    (init as RequestInit & { next?: { revalidate?: number | false; tags?: string[] } }).next = {
      ...(revalidate !== undefined ? { revalidate } : {}),
      ...(tags ? { tags } : {}),
    };
  }

  const res = await fetch(url, init);
  const text = await res.text();
  const data = text ? safeJson(text) : null;

  if (!res.ok) {
    const error = new Error(
      (data as { error?: string })?.error || `Request failed: ${res.status}`
    ) as ApiError;
    error.status = res.status;
    error.details = (data as { details?: unknown })?.details;
    throw error;
  }
  return data as T;
}

function safeJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}
