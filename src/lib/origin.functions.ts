import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";

/**
 * Absolute origin of the current request (e.g. https://example.com).
 * Used to build absolute og:image / canonical URLs, which social crawlers require.
 */
export const getRequestOrigin = createServerFn({ method: "GET" }).handler(() => {
  try {
    const request = getRequest();
    const proto = request.headers.get("x-forwarded-proto") ?? "https";
    const host = request.headers.get("host");
    return host ? `${proto}://${host}` : "";
  } catch {
    return "";
  }
});
