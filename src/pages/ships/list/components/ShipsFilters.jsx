import TableFilters from "@/components/shared/TableFilters";
import { Input } from "@/components/ui/input";
import VesselTypeDropdown from "@/components/ships/VesselTypeDropdown";
import CountryDropdown from "@/components/ships/CountryDropdown";

export default function ShipsFilters({
  filters,
  onFilterChange,
  onSearch,
  onReset,
}) {
  return (
    <TableFilters onSearch={onSearch} onReset={onReset}>

          <Input
            value={filters.search ?? ""}
            onChange={(event) => onFilterChange("search", event.target.value)}
            placeholder="search"
            aria-label="search"
          />
          <Input
            value={filters.name ?? ""}
            onChange={(event) => onFilterChange("name", event.target.value)}
            placeholder="Vessel name"
            aria-label="Vessel name"
          />

          <Input
            value={filters.imo ?? ""}
            onChange={(event) => onFilterChange("imo_like", event.target.value)}
            placeholder="IMO"
            aria-label="IMO"
          />

          <CountryDropdown
            selected={filters.flag ?? ""}
            onChange={(country) => onFilterChange("flag", country ?? "")}
          />

          <VesselTypeDropdown
            selected={filters.vessel_type ?? []}
            onChange={(selected) => onFilterChange("vessel_type", selected)}
          />
    </TableFilters>
  );
}
