// @/hooks/useShipSubtype.js
import { getShipSubtype } from "@/api/ships";
import { useQuery } from "@tanstack/react-query";

export function useShipSubtype(options = {}) {
  return useQuery({
    queryKey: ["ship-subtype"],
    queryFn: getShipSubtype,
    ...options,
  });
}