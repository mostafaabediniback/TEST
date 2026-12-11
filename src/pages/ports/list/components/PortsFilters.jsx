import TableFilters from "@/components/shared/TableFilters";
import CountryDropdown from "@/components/ships/CountryDropdown";
import { Input } from "@/components/ui/input";

export default function PortsFilters({ filters, onFilterChange, onSearch, onReset }) {
  return (
    <TableFilters onSearch={onSearch} onReset={onReset} gridClassName="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <Input value={filters.search ?? ""} onChange={(event) => onFilterChange("search", event.target.value)} placeholder="Search" aria-label="Search" />
      <Input value={filters.name ?? ""} onChange={(event) => onFilterChange("name", event.target.value)} placeholder="Port name" aria-label="Port name" />
      <CountryDropdown selected={filters.country_name ?? ""} onChange={(country) => onFilterChange("country_name", country ?? "")} placeholder="Select a country" />
    </TableFilters>
  );
}
