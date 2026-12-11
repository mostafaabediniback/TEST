import { getShips } from "@/api/ships";
import { useQuery } from "@tanstack/react-query";

export function useShips({ page = 1, page_size = 20, sort_by = "id", sort_order = "desc", ...filters } = {}, options = {}) {
  const queryParams = { page, page_size, sort_by, sort_order, ...filters };
  return useQuery({
    queryKey: ["ships", queryParams],
    queryFn: () => getShips(queryParams),
    ...options,
  });
}
