import { prepareQueryParams, recordDateKeys, voyageDateKeys } from "@/lib/prepareQueryParams";

import axiosClient from "./axiosClient";

export async function getVoyages({ page = 1, page_size = 20, sort_by = "id", sort_order = "desc", ...filters } = {}) {
  const { data } = await axiosClient.get("/mersad/voyages", {
    params: prepareQueryParams({ page, page_size, sort_by, sort_order, ...filters }, [...recordDateKeys, ...voyageDateKeys]),
  });
  return data;
}

export async function getVoyagePositionsTimeline(voyageId, search) {
  const response = await axiosClient.get(
    `/mersad/voyage/${voyageId}/positions/timeline`,
    { params: { search: search?.trim() || undefined } },
  );

  return response.data;
}