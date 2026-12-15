import { ApiError } from "./api/api-error";

export { cn } from "cn"


export function updateQueryParams(
  searchParams: URLSearchParams,
  updates: Record<string, string | number | null>
) {
  const params = new URLSearchParams(searchParams);

  Object.entries(updates).forEach(([key, value]) => {
    if (value === null || value === "") {
      params.delete(key);
    } else {
      params.set(key, String(value));
    }
  });

  return params.toString();
}

export function extractApiErrorMessage(
  error: unknown,
  fallback: string,
): string {
  if (error instanceof ApiError) {
    if (Array.isArray(error.message)) {
      return (error.message as unknown as string[]).join(", ");
    }
    return error.message || fallback;
  }
  if (error instanceof Error && error.message) {
    return error.message;
  }
  return fallback;
}

export function formatPrice(price: number | string | undefined): string {
  if (price === undefined || price === null) return "—";
  const numeric = typeof price === "string" ? Number(price) : price;
  if (!Number.isFinite(numeric)) return "—";
  return `${numeric.toLocaleString("vi-VN")}`;
}

export function getNameInitials(name?: string | null): string {
  if (!name?.trim()) return "U";
  return name
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function formatShortLocation(
  district?: string | null,
  city?: string | null,
): string {
  return [district, city].filter((part) => part && part.trim()).join(", ");
}

export function formatFullAddress(parts: {
  address?: string | null;
  ward?: string | null;
  district?: string | null;
  city?: string | null;
}): string {
  return [parts.address, parts.ward, parts.district, parts.city]
    .filter((part) => part && part.trim())
    .join(", ");
}
