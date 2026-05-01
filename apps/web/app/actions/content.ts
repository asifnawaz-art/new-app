"use server";

import { revalidatePath } from "next/cache";
import { apiFetch } from "@/lib/api";
import { getServerToken } from "@/lib/auth";

export interface ActionResult {
  ok: boolean;
  error?: string;
}

async function withToken<T>(fn: (token: string) => Promise<T>) {
  const token = await getServerToken();
  if (!token) throw new Error("Not authenticated");
  return fn(token);
}

// ---------- Boards ----------

export async function createBoardAction(
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  try {
    await withToken((token) =>
      apiFetch("/boards", {
        method: "POST",
        token,
        body: {
          name: String(formData.get("name") || "").trim(),
          description:
            String(formData.get("description") || "").trim() || undefined,
        },
        cache: "no-store",
      })
    );
    revalidatePath("/dashboard/boards");
    revalidatePath("/boards");
    revalidatePath("/");
    return { ok: true };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}

export async function deleteBoardAction(formData: FormData) {
  const id = String(formData.get("id") || "");
  if (!id) return;
  await withToken((token) =>
    apiFetch(`/boards/${id}`, { method: "DELETE", token, cache: "no-store" })
  );
  revalidatePath("/dashboard/boards");
  revalidatePath("/boards");
  revalidatePath("/");
}

// ---------- Classes ----------

export async function createClassAction(
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  try {
    const level = formData.get("level");
    await withToken((token) =>
      apiFetch("/classes", {
        method: "POST",
        token,
        body: {
          name: String(formData.get("name") || "").trim(),
          boardId: String(formData.get("boardId") || ""),
          level: level ? Number(level) : undefined,
          description:
            String(formData.get("description") || "").trim() || undefined,
        },
        cache: "no-store",
      })
    );
    revalidatePath("/dashboard/classes");
    revalidatePath("/classes");
    return { ok: true };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}

export async function deleteClassAction(formData: FormData) {
  const id = String(formData.get("id") || "");
  if (!id) return;
  await withToken((token) =>
    apiFetch(`/classes/${id}`, { method: "DELETE", token, cache: "no-store" })
  );
  revalidatePath("/dashboard/classes");
  revalidatePath("/classes");
}

// ---------- Subjects ----------

export async function createSubjectAction(
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  try {
    await withToken((token) =>
      apiFetch("/subjects", {
        method: "POST",
        token,
        body: {
          name: String(formData.get("name") || "").trim(),
          classId: String(formData.get("classId") || ""),
          description:
            String(formData.get("description") || "").trim() || undefined,
          content:
            String(formData.get("content") || "").trim() || undefined,
          isPublished: formData.get("isPublished") === "on",
        },
        cache: "no-store",
      })
    );
    revalidatePath("/dashboard/subjects");
    revalidatePath("/subjects");
    return { ok: true };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}

export async function toggleSubjectPublishAction(formData: FormData) {
  const id = String(formData.get("id") || "");
  const isPublished = formData.get("isPublished") === "true";
  if (!id) return;
  await withToken((token) =>
    apiFetch(`/subjects/${id}`, {
      method: "PATCH",
      token,
      body: { isPublished: !isPublished },
      cache: "no-store",
    })
  );
  revalidatePath("/dashboard/subjects");
  revalidatePath("/subjects");
}

export async function deleteSubjectAction(formData: FormData) {
  const id = String(formData.get("id") || "");
  if (!id) return;
  await withToken((token) =>
    apiFetch(`/subjects/${id}`, { method: "DELETE", token, cache: "no-store" })
  );
  revalidatePath("/dashboard/subjects");
  revalidatePath("/subjects");
}
