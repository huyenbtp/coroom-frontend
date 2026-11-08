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
