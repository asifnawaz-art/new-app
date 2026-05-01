"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { AUTH_COOKIE } from "@/lib/auth";
import type { User } from "@/lib/types";

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: 60 * 60 * 24 * 7, // 7 days
};

export interface AuthResult {
  ok: boolean;
  error?: string;
}

export async function loginAction(
  _prev: AuthResult | null,
  formData: FormData
): Promise<AuthResult> {
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");
  if (!email || !password) {
    return { ok: false, error: "Email and password are required" };
  }
  try {
    const data = await apiFetch<{ token: string; user: User }>("/auth/login", {
      method: "POST",
      body: { email, password },
      cache: "no-store",
    });
    const store = await cookies();
    store.set(AUTH_COOKIE, data.token, COOKIE_OPTIONS);
    return { ok: true };
  } catch (e) {
    return { ok: false, error: (e as Error).message || "Login failed" };
  }
}

export async function registerAction(
  _prev: AuthResult | null,
  formData: FormData
): Promise<AuthResult> {
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");
  const name = String(formData.get("name") || "").trim();
  const role = (String(formData.get("role") || "USER") || "USER") as
    | "USER"
    | "CONTRIBUTOR";
  if (!email || !password) {
    return { ok: false, error: "Email and password are required" };
  }
  if (password.length < 8) {
    return { ok: false, error: "Password must be at least 8 characters" };
  }
  try {
    const data = await apiFetch<{ token: string; user: User }>(
      "/auth/register",
      {
        method: "POST",
        body: { email, password, name: name || undefined, role },
        cache: "no-store",
      }
    );
    const store = await cookies();
    store.set(AUTH_COOKIE, data.token, COOKIE_OPTIONS);
    return { ok: true };
  } catch (e) {
    return { ok: false, error: (e as Error).message || "Registration failed" };
  }
}

export async function logoutAction() {
  const store = await cookies();
  store.delete(AUTH_COOKIE);
  redirect("/");
}
