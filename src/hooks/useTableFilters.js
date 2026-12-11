import { useSearchParams } from "react-router-dom";

export function readTableFilters(params, defaults, aliases = {}) {
  const filters = { ...defaults };
  for (const [key, fallback] of Object.entries(defaults)) {
    const name = aliases[key] ?? key;
    if (!params.has(name)) continue;
    filters[key] = Array.isArray(fallback) ? params.getAll(name) : params.get(name);
  }
  return filters;
}

export function writeTableFilters(current, filters, keys = Object.keys(filters), aliases = {}) {
  const next = new URLSearchParams(current);
  for (const key of keys) {
    const name = aliases[key] ?? key;
    next.delete(name);
    if (name !== key) next.delete(key);
    const value = filters[key];
    for (const item of Array.isArray(value) ? value : [value]) {
      if (item != null && item !== "" && !(key === "imo_status" && item === "any")) next.append(name, String(item));
    }
  }
  return next;
}

export function useTableFilters() {
  const [searchParams, setSearchParams] = useSearchParams();
  function writeFilters(filters, keys, aliases, options = { replace: true }) {
    setSearchParams((current) => writeTableFilters(current, filters, keys, aliases), options);
  }
  return { searchParams, setSearchParams, writeFilters };
}
