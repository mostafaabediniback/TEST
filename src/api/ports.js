import { toUnixSeconds } from "@/lib/dateTime";
import axiosClient from "./axiosClient";

export async function getPorts({
  page = 1,
  page_size = 20,
  search,
  id,
  country_code,
  timezone,
  name,
  alternative_name,
  unlo_code,
  country_name,
  gallery_url,
  lon_min,
  lon_max,
  lat_min,
  lat_max,
  create_time_from,
  create_time_to,
  update_time_from,
  update_time_to,
  sort_by = "id",
  sort_order = "asc",
} = {}) {
  const params = {
    page,
    page_size,
    search: search?.trim() || undefined,
    id,
    country_code,
    timezone,
    name,
    alternative_name,
    unlo_code,
    country_name,
    gallery_url,
    lon_min,
    lon_max,
    lat_min,
    lat_max,
    create_time_from: toUnixSeconds(create_time_from),
    create_time_to: toUnixSeconds(create_time_to),
    update_time_from: toUnixSeconds(update_time_from),
    update_time_to: toUnixSeconds(update_time_to),
    sort_by,
    sort_order,
  };
  const response = await axiosClient.get("/mersad/ports", { params });

  return response.data;
}
export async function getPortDetails(id) {
  const response = await axiosClient.get(`/mersad/port/${id}/details`);
  return response.data;
}

export async function getPortInPort(
  id,
  {
    page = 1,
    page_size = 20,
    search,
    vessel_name,
    vessel_imo,
    vessel_flag,
    vessel_subtype = [],
    vessel_status = ["Moored", "At Anchor"],
    arrival_time_from,
    arrival_time_to,
  } = {},
) {
  const params = {
    page,
    page_size,
    vessel_subtype,
    vessel_status,
    arrival_time_from,
    arrival_time_to,
  };

  if (vessel_name) params.vessel_name = vessel_name;
  if (search) params.search = search;
  if (vessel_imo) params.vessel_imo = vessel_imo;
  if (vessel_flag) params.vessel_flag = vessel_flag;

  const response = await axiosClient.get(`/mersad/port/${id}/in_port`, {
    params,
          paramsSerializer: {
        indexes: null,
      },
    // keep your existing paramsSerializer
  });

  return response.data;
}
export async function getPortVoyages(id, options = {}) {
  const {
    page = 1,
    page_size = 20,
    port_type = "all",
    arrival_type = "all",
    arrival_time_from,
    arrival_time_to,
    departure_time_from,
    departure_time_to,
    search,
    vessel_name,

    vessel_type,
    vessel_subtype,
    vessel_flag,
    vessel_imo,
    vessel_status,
    sort_by = "id",
    sort_order = "asc",
  } = options;

  const params = new URLSearchParams();

  const values = {
    page,
    page_size,
    port_type,
    arrival_type,
    search: search?.trim(),
    vessel_name,
    vessel_subtype,
    vessel_flag,
    vessel_imo,
    arrival_time_from: toUnixSeconds(arrival_time_from),
    arrival_time_to: toUnixSeconds(arrival_time_to),
    departure_time_from: toUnixSeconds(departure_time_from),
    departure_time_to: toUnixSeconds(departure_time_to),
    sort_by,
    sort_order,
  };

  Object.entries(values).forEach(([key, value]) => {
    if (value != null && value !== "") {
      params.append(key, String(value));
    }
  });

  const vesselTypes = Array.isArray(vessel_type)
    ? vessel_type
    : vessel_type
      ? [vessel_type]
      : [];

  vesselTypes.forEach((type) => {
    if (type) params.append("vessel_type", String(type));
  });

  const vesselStatuses = Array.isArray(vessel_status)
    ? vessel_status
    : vessel_status
      ? [vessel_status]
      : [];

  vesselStatuses.forEach((status) => {
    if (status) params.append("vessel_status", String(status));
  });

  const response = await axiosClient.get(`/mersad/port/${id}/voyages`, {
    params,
  });

  return response.data;
}

export async function searchPortsByName(name, page = 1, pageSize = 100, id) {
  const response = await axiosClient.get("/mersad/ports/name", {
    params: {
      name,
      page,
      page_size: pageSize,
      ...(id ? { id } : {}),
    },
  });

  return response.data;
}

export async function getPortCompanies(portId, radiusMeters = 12000) {
  const response = await axiosClient.get(`/mersad/port/${portId}/companies`, {
    params: { radius_meters: radiusMeters },
  });

  return response.data;
}



export async function getPortShipsTimeline(id, params = {}) {
  const response = await axiosClient.get(
    `/mersad/port/${id}/ship/timeline4`,
    {
      params,
      paramsSerializer: {
        indexes: null,
      },
    },
  );

  return response.data;
}