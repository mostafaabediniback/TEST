// shipsConstants.js
export const columns = [
  { key: "name", labelKey: "Vessel Name" },
  { key: "imo", labelKey: "imo" },
  { key: "flag", labelKey: "flag" },
  { key: "vessel_type_subtype", label: "Vessel Type" },
  { key: "navigational_status", labelKey: "navigational_status" },
  { key: "ais_class", labelKey: "ais_class" },
  // { key: "vessel_maker", labelKey: "maker" },
  // { key: "yob", labelKey: "yearBuilt" },
  { key: "dwt", labelKey: "dwt" },
];


export const emptyFilters = {
  search: "",
  name: "",
  imo: "",
  flag: "",
  vessel_type: [],
  vessel_class: "",
  vessel_maker: "",
  yob_from: "",
  yob_to: "",
  loa_min: "",
  loa_max: "",
  width_min: "",
  width_max: "",
  draft_min: "",
  draft_max: "",
  dwt_min: "",
  dwt_max: "",
};

export function filtersToValue(value) {
  if (typeof value === "string") return value.trim() || undefined;
  return value || undefined;
}
