import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const DEFAULT_API_URL = "http://localhost:8000";

// A misconfigured env var (missing, empty, or not a valid URL — e.g. missing
// its http(s):// prefix) must never crash every admin request; fall back to
// the dev default and log so it's obvious why requests are failing.
function resolveApiUrl(): string {
  const raw = process.env.NEXT_PUBLIC_API_URL;
  if (raw) {
    try {
      new URL(raw);
      return raw.replace(/\/$/, "");
    } catch {
      console.warn(`NEXT_PUBLIC_API_URL is set but not a valid URL: "${raw}". Falling back to ${DEFAULT_API_URL}.`);
    }
  }
  return DEFAULT_API_URL;
}

const API_URL = resolveApiUrl();

export const ADMIN_TOKEN_COOKIE = "admin_token";

export class AdminApiError extends Error {
  status: number;
  errors?: Record<string, string[]>;

  constructor(message: string, status: number, errors?: Record<string, string[]>) {
    super(message);
    this.name = "AdminApiError";
    this.status = status;
    this.errors = errors;
  }
}

export function adminApiErrorMessage(error: unknown, fallback: string): string {
  if (!(error instanceof AdminApiError)) return fallback;

  const validationErrors = Object.entries(error.errors ?? {});
  const failedFileUpload = validationErrors.some(([field, messages]) =>
    (/^(images(?:\.\d+)?|image|cover_image)$/.test(field) && messages.some((message) => /failed to upload/i.test(message)))
  );
  if (failedFileUpload) {
    const galleryError = validationErrors.some(([field]) => /^images(?:\.\d+)?$/.test(field));
    return galleryError
      ? "A gallery image could not be uploaded. Check that it is a valid image under 5 MB, choose it again, and save."
      : "The image could not be uploaded. Check that it is a valid image under 5 MB, choose it again, and save.";
  }

  const imageSizeError = validationErrors.some(([field, messages]) =>
    (/^(images(?:\.\d+)?|image|cover_image)$/.test(field) && messages.some((message) => /may not be greater than 5120 kilobytes/i.test(message)))
  );
  if (imageSizeError) return "Each image must be 5 MB or smaller. Choose a smaller image and save again.";

  const validationMessages = validationErrors.flatMap(([, messages]) => messages);
  if (validationMessages.length) return validationMessages[0];

  return error.message || fallback;
}

export async function getAdminToken() {
  const store = await cookies();
  return store.get(ADMIN_TOKEN_COOKIE)?.value ?? null;
}

export async function adminApiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const token = await getAdminToken();
  const isFormData = init?.body instanceof FormData;

  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      Accept: "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init?.headers,
    },
  });

  const body = await res.json().catch(() => null);

  if (!res.ok) {
    throw new AdminApiError(body?.message ?? "Request failed.", res.status, body?.errors);
  }

  return body as T;
}

export type AdminUser = { id: number; name: string; email: string };

export async function requireAdmin(): Promise<AdminUser> {
  const token = await getAdminToken();

  if (!token) {
    redirect("/admin/login");
  }

  try {
    return await adminApiFetch<AdminUser>("/api/admin/me");
  } catch {
    redirect("/admin/login");
  }
}

export async function adminLogin(email: string, password: string) {
  const res = await fetch(`${API_URL}/api/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const body = await res.json().catch(() => null);

  if (!res.ok) {
    throw new AdminApiError(body?.message ?? "Invalid credentials.", res.status);
  }

  return body as { token: string; user: { id: number; name: string; email: string } };
}
