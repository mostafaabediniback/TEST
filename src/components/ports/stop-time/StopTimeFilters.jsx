import TableFilters, { TableFilterInput } from "@/components/shared/TableFilters";
import DateRangeFilter from "@/components/DateRangeFilter";
import TypeDropdown from "@/components/TypeDropdown";
import VesselTypeDropdown from "@/components/ships/VesselTypeDropdown";

export default function StopTimeFilters({
  filters = {},
  onChange,
  dateRange,
  onDateRangeChange,
  onSearch,
  onReset,
}) {
  return (
    <TableFilters onSearch={onSearch} onReset={onReset}>
      <TableFilterInput
        value={filters.search ?? ""}
        onChange={(event) => onChange("search", event.target.value)}
        placeholder="Search"
        aria-label="Search"
      />
      <TableFilterInput
        value={filters.vesselName ?? ""}
        onChange={(event) => onChange("vesselName", event.target.value)}
        placeholder="Vessel name"
        aria-label="Vessel name"
      />
      <TableFilterInput
        value={filters.vesselImo ?? ""}
        onChange={(event) => onChange("vesselImo", event.target.value)}
        placeholder="Vessel IMO"
        aria-label="Vessel IMO"
      />
      <VesselTypeDropdown
        selected={filters.vesselType ?? []}
        onChange={(selected) => onChange("vesselType", selected)}
        placeholder="Vessel type"
      />
      <TypeDropdown
        multiple
        selectedValue={filters.vesselStatus ?? []}
        onChange={(selected) => onChange("vesselStatus", selected)}
        placeholder="Vessel status"
      />
      <DateRangeFilter
        compact
        dateRange={dateRange}
        onDateRangeChange={onDateRangeChange}
        label="Date and time range"
      />
    </TableFilters>
  );
}
