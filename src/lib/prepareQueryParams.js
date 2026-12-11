import { toUnixSeconds } from "@/lib/dateTime";

export function prepareQueryParams(values = {}, dateKeys = []) {
  const params = new URLSearchParams();

  for (const [key, raw] of Object.entries(values)) {
    const value = dateKeys.includes(key) ? toUnixSeconds(raw) : raw;
    const items = Array.isArray(value) ? value : [value];

    for (const item of items) {
      const normalized = key === "search" && typeof item === "string" ? item.trim() : item;
      if (normalized !== undefined && normalized !== null && normalized !== "") {
        params.append(key, String(normalized));
      }
    }
  }

  return params;
}

export const recordDateKeys = [
  "create_time_from", "create_time_to", "update_time_from", "update_time_to",
];

export const voyageDateKeys = [
  "arrival_time_from", "arrival_time_to", "departure_time_from", "departure_time_to",
];
