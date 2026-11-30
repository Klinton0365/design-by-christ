"use server";

import { revalidatePath } from "next/cache";
import { adminApiFetch, adminApiErrorMessage } from "@/lib/admin-api";

export type ProjectFormState = { error: string | null; success: string | null };

function buildPayload(formData: FormData) {
  const payload = new FormData();
  payload.set("title", String(formData.get("title") ?? ""));
  payload.set("slug", String(formData.get("slug") ?? ""));
  payload.set("category", String(formData.get("category") ?? ""));
  payload.set("client", String(formData.get("client") ?? ""));
  payload.set("project_date", String(formData.get("project_date") ?? ""));
  payload.set("external_link", String(formData.get("external_link") ?? ""));
  payload.set("description", String(formData.get("description") ?? ""));
  payload.set("sort_order", String(formData.get("sort_order") ?? "0"));
  payload.set("is_published", formData.get("is_published") === "1" ? "1" : "0");
  payload.set("show_on_home", formData.get("show_on_home") === "1" ? "1" : "0");

  const tagsRaw = String(formData.get("tags") ?? "");
  const tags = tagsRaw
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  tags.forEach((tag) => payload.append("tags[]", tag));
  formData.getAll("images").forEach((file) => {
    if (file instanceof File && file.size > 0) payload.append("images[]", file);
  });

  return payload;
}

export async function createProjectAction(
  _prevState: ProjectFormState,
  formData: FormData
): Promise<ProjectFormState> {
  try {
    await adminApiFetch("/api/admin/projects", {
      method: "POST",
      body: buildPayload(formData),
    });
  } catch (err) {
    return {
      error: adminApiErrorMessage(err, "Could not create the project. Check the image type and size, then try again."),
      success: null,
    };
  }

  revalidatePath("/admin/projects");
  revalidatePath("/");
  revalidatePath("/project");
  return { error: null, success: "Project created successfully." };
}

export async function updateProjectAction(
  slug: string,
  _prevState: ProjectFormState,
  formData: FormData
): Promise<ProjectFormState> {
  const payload = buildPayload(formData);
  payload.set("_method", "PUT");

  try {
    await adminApiFetch(`/api/admin/projects/${slug}`, {
      method: "POST",
      body: payload,
    });
  } catch (err) {
    return {
      error: adminApiErrorMessage(err, "Could not update the project. Check the image type and size, then try again."),
      success: null,
    };
  }

  revalidatePath("/admin/projects");
  revalidatePath(`/admin/projects/${slug}/edit`);
  revalidatePath("/");
  revalidatePath("/project");
  revalidatePath(`/project/${slug}`);
  return { error: null, success: "Project changes saved successfully." };
}

export async function deleteProjectAction(slug: string) {
  await adminApiFetch(`/api/admin/projects/${slug}`, { method: "DELETE" });
  revalidatePath("/admin/projects");
  revalidatePath("/");
  revalidatePath("/project");
  revalidatePath(`/project/${slug}`);
}

export async function toggleShowOnHomeAction(slug: string, nextValue: boolean) {
  await adminApiFetch(`/api/admin/projects/${slug}/home`, {
    method: "PATCH",
    body: JSON.stringify({ show_on_home: nextValue }),
  });

  revalidatePath("/admin/projects");
  revalidatePath("/");
  revalidatePath("/project");
  revalidatePath(`/project/${slug}`);
}

export async function setCoverImageAction(slug: string, imageId: number) {
  const payload = new FormData();
  payload.set("_method", "PATCH");
  payload.set("is_cover", "1");

  await adminApiFetch(`/api/admin/projects/${slug}/images/${imageId}`, {
    method: "POST",
    body: payload,
  });

  revalidatePath(`/admin/projects/${slug}/edit`);
  revalidatePath("/");
  revalidatePath("/project");
  revalidatePath(`/project/${slug}`);
}

export async function deleteProjectImageAction(slug: string, imageId: number) {
  await adminApiFetch(`/api/admin/projects/${slug}/images/${imageId}`, { method: "DELETE" });
  revalidatePath(`/admin/projects/${slug}/edit`);
  revalidatePath("/");
  revalidatePath("/project");
  revalidatePath(`/project/${slug}`);
}
