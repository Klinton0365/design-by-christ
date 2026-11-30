"use server";

import { revalidatePath } from "next/cache";
import { adminApiFetch, adminApiErrorMessage } from "@/lib/admin-api";

export type ServiceFormState = { error: string | null; success: string | null };

function buildPayload(formData: FormData) {
  const payload = new FormData();
  payload.set("title", String(formData.get("title") ?? ""));
  payload.set("slug", String(formData.get("slug") ?? ""));
  payload.set("summary", String(formData.get("summary") ?? ""));
  payload.set("description", String(formData.get("description") ?? ""));
  payload.set("sort_order", String(formData.get("sort_order") ?? "0"));
  payload.set("is_published", formData.get("is_published") === "1" ? "1" : "0");

  const image = formData.get("image");
  if (image instanceof File && image.size > 0) {
    payload.set("image", image);
  }
  formData.getAll("images").forEach((file) => {
    if (file instanceof File && file.size > 0) payload.append("images[]", file);
  });

  return payload;
}

export async function createServiceAction(
  _prevState: ServiceFormState,
  formData: FormData
): Promise<ServiceFormState> {
  try {
    await adminApiFetch("/api/admin/services", {
      method: "POST",
      body: buildPayload(formData),
    });
  } catch (err) {
    return {
      error: adminApiErrorMessage(err, "Could not create the service. Check the image type and size, then try again."),
      success: null,
    };
  }

  revalidatePath("/admin/services");
  revalidatePath("/");
  revalidatePath("/services");
  return { error: null, success: "Service created successfully." };
}

export async function updateServiceAction(
  slug: string,
  _prevState: ServiceFormState,
  formData: FormData
): Promise<ServiceFormState> {
  const payload = buildPayload(formData);
  payload.set("_method", "PUT");

  try {
    await adminApiFetch(`/api/admin/services/${slug}`, {
      method: "POST",
      body: payload,
    });
  } catch (err) {
    return {
      error: adminApiErrorMessage(err, "Could not update the service. Check the image type and size, then try again."),
      success: null,
    };
  }

  revalidatePath("/admin/services");
  revalidatePath(`/admin/services/${slug}/edit`);
  revalidatePath("/");
  revalidatePath("/services");
  return { error: null, success: "Service changes saved successfully." };
}

export async function deleteServiceAction(slug: string) {
  await adminApiFetch(`/api/admin/services/${slug}`, { method: "DELETE" });
  revalidatePath("/admin/services");
  revalidatePath("/");
  revalidatePath("/services");
}

export async function deleteServiceImageAction(slug: string, imageId: number) {
  await adminApiFetch(`/api/admin/services/${slug}/images/${imageId}`, { method: "DELETE" });
  revalidatePath(`/admin/services/${slug}/edit`);
  revalidatePath("/");
  revalidatePath("/services");
}
