import { prepareQueryParams, recordDateKeys, voyageDateKeys } from "@/lib/prepareQueryParams";
import axiosClient from "./axiosClient";

export async function getPorts({ page = 1, page_size = 20, sort_by = "id", sort_order = "asc", ...filters } = {}, { signal } = {}) {
  const { data } = await axiosClient.get("/mersad/ports", {
    signal,
    params: prepareQueryParams({ page, page_size, sort_by, sort_order, ...filters }, recordDateKeys),
  });
  return data;
}

export async function getPortDetails(id) {
  const response = await axiosClient.get(`/mersad/port/${id}/details`);
  return response.data;
}

export async function getPortInPort(id, { page = 1, page_size = 20, vessel_subtype = [], vessel_status = ["Moored", "At Anchor"], ...filters } = {}) {
  const { data } = await axiosClient.get(`/mersad/port/${id}/in_port`, {
    params: prepareQueryParams({ page, page_size, vessel_subtype, vessel_status, ...filters }),
  });
  return data;
}

export async function getPortVoyages(id, { page = 1, page_size = 20, port_type = "all", arrival_type = "all", sort_by = "id", sort_order = "asc", ...filters } = {}) {
  const { data } = await axiosClient.get(`/mersad/port/${id}/voyages`, {
    params: prepareQueryParams({ page, page_size, port_type, arrival_type, sort_by, sort_order, ...filters, vessel_subtype: Array.isArray(filters.vessel_subtype) ? filters.vessel_subtype.join(",") : filters.vessel_subtype }, voyageDateKeys),
  });
  return data;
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