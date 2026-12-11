export function parseDate(value) {
  if (!value) return undefined;

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

export function formatElapsedTime(seconds) {
  if (seconds == null) return "—";

  const totalSeconds = Number(seconds);
  if (!Number.isFinite(totalSeconds)) return "—";

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const remainingSeconds = totalSeconds % 60;

  return [
    days && `${days}d`,
    hours && `${hours}h`,
    minutes && `${minutes}m`,
    `${remainingSeconds}s`,
  ]
    .filter(Boolean)
    .join(" ");
}

export function getInitialFilters(params) {
  const arrivalFrom = parseDate(params.get("arrival_from"));
  const arrivalTo = parseDate(params.get("arrival_to"));

  return {
    search: params.get("search")?.trim() || undefined,
    vessel_name: params.get("vessel_name") || undefined,
    vessel_flag: params.get("vessel_flag") || undefined,
    vessel_imo: params.get("vessel_imo") || undefined,
    vessel_subtype: params.getAll("vessel_subtype"),
    vessel_status: params.getAll("vessel_status"),
    arrival_time_from: arrivalFrom
      ? Math.floor(arrivalFrom.getTime() / 1000)
      : undefined,
    arrival_time_to: arrivalTo
      ? Math.floor(arrivalTo.getTime() / 1000)
      : undefined,
  };
}