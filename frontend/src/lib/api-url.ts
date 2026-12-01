const PRODUCTION_API_URL = "https://peru-stork-905599.hostingersite.com";
const LOCAL_API_URL = "http://localhost:8000";

export function resolveApiBaseUrl(): string {
  const fallback = process.env.NODE_ENV === "production" ? PRODUCTION_API_URL : LOCAL_API_URL;
  const raw = process.env.NEXT_PUBLIC_API_URL;

  if (!raw) return fallback;

  try {
    const url = new URL(raw);

    if (
      process.env.NODE_ENV === "production" &&
      (url.hostname === "localhost" || url.hostname === "127.0.0.1")
    ) {
      console.warn(`NEXT_PUBLIC_API_URL points to localhost in production. Using ${PRODUCTION_API_URL}.`);
      return PRODUCTION_API_URL;
    }

    return raw.replace(/\/$/, "");
  } catch {
    console.warn(`NEXT_PUBLIC_API_URL is not a valid URL. Falling back to ${fallback}.`);
    return fallback;
  }
}

export function normalizeApiMediaUrls<T>(value: T, apiBaseUrl: string): T {
  if (Array.isArray(value)) {
    return value.map((item) => normalizeApiMediaUrls(item, apiBaseUrl)) as T;
  }

  if (!value || typeof value !== "object") return value;

  const normalized = Object.fromEntries(
    Object.entries(value).map(([key, item]) => {
      if ((key === "image_url" || key === "cover_image_url") && typeof item === "string") {
        try {
          const imageUrl = new URL(item);
          if (["localhost", "127.0.0.1", "::1"].includes(imageUrl.hostname)) {
            return [key, `${apiBaseUrl}${imageUrl.pathname}${imageUrl.search}${imageUrl.hash}`];
          }
        } catch {
          // Leave non-absolute or malformed values unchanged.
        }
      }

      return [key, normalizeApiMediaUrls(item, apiBaseUrl)];
    })
  );

  return normalized as T;
}
