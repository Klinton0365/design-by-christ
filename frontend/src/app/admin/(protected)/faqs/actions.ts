"use server";

import { revalidatePath } from "next/cache";
import { adminApiFetch, AdminApiError } from "@/lib/admin-api";

export type FaqFormState = { error: string | null; success: string | null };

function buildPayload(formData: FormData) {
  return {
    question: String(formData.get("question") ?? ""),
    answer: String(formData.get("answer") ?? ""),
    sort_order: Number(formData.get("sort_order") ?? 0),
    is_published: formData.get("is_published") === "1",
  };
}

export async function createFaqAction(
  _prevState: FaqFormState,
  formData: FormData
): Promise<FaqFormState> {
  try {
    await adminApiFetch("/api/admin/faqs", {
      method: "POST",
      body: JSON.stringify(buildPayload(formData)),
    });
  } catch (err) {
    return {
      error: err instanceof AdminApiError ? err.message : "Could not create the FAQ.",
      success: null,
    };
  }

  revalidatePath("/admin/faqs");
  revalidatePath("/contact");
  return { error: null, success: "FAQ created successfully." };
}

export async function updateFaqAction(
  id: number,
  _prevState: FaqFormState,
  formData: FormData
): Promise<FaqFormState> {
  try {
    await adminApiFetch(`/api/admin/faqs/${id}`, {
      method: "PUT",
      body: JSON.stringify(buildPayload(formData)),
    });
  } catch (err) {
    return {
      error: err instanceof AdminApiError ? err.message : "Could not update the FAQ.",
      success: null,
    };
  }

  revalidatePath("/admin/faqs");
  revalidatePath("/contact");
  return { error: null, success: "FAQ changes saved successfully." };
}

export async function deleteFaqAction(id: number) {
  await adminApiFetch(`/api/admin/faqs/${id}`, { method: "DELETE" });
  revalidatePath("/admin/faqs");
  revalidatePath("/contact");
}
