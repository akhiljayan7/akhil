/**
 * Prevents open-redirect vulnerabilities on auth callbacks by permitting only
 * safe relative single-slash application paths.
 */
export function sanitizeRelativeRedirect(
  rawNext: string | null | undefined,
  fallbackPath: string
): string {
  if (!rawNext) return fallbackPath;
  const trimmed = rawNext.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.startsWith("/\\")) {
    return fallbackPath;
  }
  try {
    const parsed = new URL(trimmed, "https://akhiltj.in");
    if (parsed.origin !== "https://akhiltj.in") {
      return fallbackPath;
    }
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return fallbackPath;
  }
}
