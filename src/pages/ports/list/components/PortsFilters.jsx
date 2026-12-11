import TableFilters, { TableFilterInput } from "@/components/shared/TableFilters";
import CountryDropdown from "@/components/ships/CountryDropdown";

export default function PortsFilters({ filters, onFilterChange, onSearch, onReset }) {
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
        placeholder="Port name"
        aria-label="Port name"
      />
      <CountryDropdown
        selected={filters.country_name ?? ""}
        onChange={(country) => onFilterChange("country_name", country ?? "")}
        placeholder="Select a country"
      />
    </TableFilters>
  );
}
