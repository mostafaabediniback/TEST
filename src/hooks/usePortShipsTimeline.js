// hooks/usePortShipsTimeline.js
import { useQuery } from "@tanstack/react-query";
import { getPortShipsTimeline } from "@/api/ports";

export function usePortShipsTimeline(id, filters = {}, options = {}) {
  return useQuery({
    queryKey: ["port-ships-timeline", id, filters],
    queryFn: () => getPortShipsTimeline(id, filters),
    enabled: Boolean(id),
    ...options,
  });
}