import { useQuery } from "@tanstack/react-query";
import { getVoyagePositionsTimeline } from "@/api/voyages";

export function useVoyagePositionsTimeline(voyageId, search) {
  return useQuery({
    queryKey: ["voyagePositionsTimeline", voyageId, search],
    queryFn: () => getVoyagePositionsTimeline(voyageId, search),
    enabled: voyageId != null,
  });
}
