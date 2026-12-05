/**
 * Formatting, slugification, and metadata display utilities.
 */

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatDate(dateString: string): string {
  if (!dateString) return "Undated";
  // Parse YYYY-MM-DD in UTC to avoid off-by-one timezone shifts during static build
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateString.trim());
  const date = isoMatch
    ? new Date(Date.UTC(Number(isoMatch[1]), Number(isoMatch[2]) - 1, Number(isoMatch[3])))
    : new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return dateString;
  }

  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function getHostname(url: string): string {
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export type StatusTone = "verified" | "reviewed" | "draft";

export function getVerificationTone(status: string): StatusTone {
  const normalized = status.toLowerCase();
  if (normalized.includes("verified") || normalized.includes("checked")) {
    return "verified";
  }
  if (normalized.includes("review") || normalized.includes("edited")) {
    return "reviewed";
  }
  return "draft";
}
