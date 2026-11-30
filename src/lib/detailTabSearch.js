// Only detail-navigation metadata is shared between tabs. Filters and
// pagination belong to the currently selected tab, even when keys overlap.
export function getDetailTabSearchParams(current, tab) {
  const next = new URLSearchParams();
  for (const key of ["from", "returnTo"]) {
    if (current.has(key)) next.set(key, current.get(key));
  }
  if (tab !== "Overview") next.set("tab", tab);
  return next;
}
