import { cookies } from "next/headers";
import { apiFetch } from "./api";
import type { User } from "./types";

export const AUTH_COOKIE = "edu_token";

export async function getServerToken(): Promise<string | null> {
  const store = await cookies();
  return store.get(AUTH_COOKIE)?.value ?? null;
}

export async function getCurrentUser(): Promise<User | null> {
  const token = await getServerToken();
  if (!token) return null;
  try {
    const data = await apiFetch<{ user: User }>("/auth/me", {
      token,
      cache: "no-store",
    });
    return data.user;
  } catch {
    return null;
  }
}
