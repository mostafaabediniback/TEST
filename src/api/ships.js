import { prepareQueryParams, recordDateKeys } from "@/lib/prepareQueryParams";
// api/ships.js

import axiosClient from "./axiosClient";

export async function getShipsInTile({ z, x, y, vessel_type, signal }) {
  const params = new URLSearchParams({ skip: "0" });

  const types = Array.isArray(vessel_type)
    ? vessel_type
    : vessel_type == null
      ? []
      : [vessel_type];

  for (const value of types) {
    params.append("vessel_type", value);
  }

  const response = await axiosClient.get(`/mersad/ship/${z}/${x}/${y}/tile`, {
    params,
    signal,
  });

  return response.data;
}

export async function getShipById(id) {
  const response = await axiosClient.get(`/mersad/ship/${id}`);
  return response.data;
}

export async function getShipPhoto(id) {
  const response = await axiosClient.get(`/mersad/ship/${id}/image`, {
    responseType: "blob",
  });

  return response.data;
}

export async function getShipPosition(id) {
  const response = await axiosClient.get(`/mersad/ship/${id}/position`);
  return response.data;
}

export async function getShipPositions(id, { signal } = {}) {
  const response = await axiosClient.get(
    `/mersad/ship/${encodeURIComponent(id)}/voyage/positions`,
    { signal },
  );
  return response.data;
}

export async function getShipVoyage(id) {
  const response = await axiosClient.get(`/mersad/ship/${id}/voyage`);
  return response.data;
}

export async function getPortById(id) {
  const response = await axiosClient.get(`/mersad/port/${id}`);
  return response.data;
}

export async function getShips({ page = 10, page_size = 20, sort_by = "id", sort_order = "desc", ...filters } = {}, { signal } = {}) {
  const { data } = await axiosClient.get("/mersad/ships", {
    signal,
    params: prepareQueryParams({ page, page_size, sort_by, sort_order, ...filters }, recordDateKeys),
  });
  return data;
}

export async function getShipSummary(id) {
  const response = await axiosClient.get(`/mersad/ship/${id}/summary`);
  return response.data;
}

export async function getShipCompanies(id) {
  const response = await axiosClient.get(`/mersad/ship/${id}/companies`);
  return response.data;
}

export async function getShipTotalCount() {
  const { data } = await axiosClient.get("/mersad/ships/total_count");
  return Number(data);
}

export async function searchShipsByName(name, page = 1, pageSize = 100, id) {
  const response = await axiosClient.get("/mersad/ships/name", {
    params: {
      name,
      page,
      page_size: pageSize,
      ...(id ? { id } : {}),
    },
  });

  return response.data;
}

export async function getShipVoyages({ shipId, ...params }) {
  const response = await axiosClient.get(
    `/mersad/ship/${encodeURIComponent(shipId)}/voyages`,
    { params },
  );

  return response.data;
}

export async function getShipSubtype() {
  const { data } = await axiosClient.get(
    "/mersad/ship/distinct/subtype_requested",
  );

  return data;
}