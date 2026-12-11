export const columns = [
  { key: "vessel_name", label: "Vessel Name" },
  { key: "vessel_imo", labelKey: "IMO" },
  { key: "vessel_details", label: "Vessel Type" },
  // { key: "id", label: "Voyage ID" },
  { key: "departure_port_name", labelKey: "Departure Port" },
  // { key: "departure_port_id", labelKey: "departurePortId" },
  { key: "departure_time", labelKey: "Departure Time" },
  { key: "arrival_port_name", labelKey: "Arrival Port" },
  // { key: "arrival_port_id", labelKey: "arrivalPortId" },
  { key: "arrival_time", labelKey: "Arrival Time" },
  // { key: "create_time", labelKey: "createTime" },
  // { key: "update_time", labelKey: "updateTime" },
];

export const emptyFilters = {
  search: "",
  id: "",
  vessel_id: "",
  departure_port_id: "",
  arrival_port_id: "",
vessel_type: "",
  vessel_subtype: [],
};
