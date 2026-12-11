import TableFilters, { TableFilterInput } from "@/components/shared/TableFilters";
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
      <TableFilterInput
        value={filters.search ?? ""}
        onChange={(event) => onFilterChange("search", event.target.value)}
        placeholder="Search"
        aria-label="Search"
      />
      <TableFilterInput
        value={filters.name ?? ""}
        onChange={(event) => onFilterChange("name", event.target.value)}
        placeholder="Vessel name"
        aria-label="Vessel name"
      />
      <TableFilterInput
        value={filters.imo ?? ""}
        onChange={(event) => onFilterChange("imo_like", event.target.value)}
        placeholder="IMO"
        aria-label="IMO"
      />
      <VesselTypeDropdown
        selected={filters.vessel_type ?? []}
        onChange={(selected) => onFilterChange("vessel_type", selected)}
        placeholder="Vessel type/subtype"
      />
      <CountryDropdown
        selected={filters.flag ?? ""}
        onChange={(country) => onFilterChange("flag", country ?? "")}
        placeholder="Vessel flag"
      />
    </TableFilters>
  );
}
