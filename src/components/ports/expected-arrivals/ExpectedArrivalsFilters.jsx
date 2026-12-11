import TableFilters, { TableFilterInput } from "@/components/shared/TableFilters";
import DateRangeFilter from "@/components/DateRangeFilter";
import TypeDropdown from "@/components/TypeDropdown";
import VesselTypeDropdown from "@/components/ships/VesselTypeDropdown";
import CountryDropdown from "@/components/ships/CountryDropdown";

export default function ExpectedArrivalsFilters({
  search,
  setSearch,
  vesselImo,
  setVesselImo,
  dateRange,
  setDateRange,
  filters,
  updateFilter,
  onSearch,
  onReset,
}) {
  return (
    <TableFilters onSearch={onSearch} onReset={onReset}>
      <TableFilterInput
        value={filters.search ?? ""}
        onChange={(event) => updateFilter("search", event.target.value)}
        placeholder="Search"
        aria-label="Search"
      />
      <TableFilterInput
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Vessel name"
        aria-label="Vessel name"
      />
      <TableFilterInput
        value={vesselImo}
        onChange={(event) => setVesselImo(event.target.value)}
        placeholder="IMO"
        aria-label="IMO"
      />
      <VesselTypeDropdown
        selected={filters.vessel_type}
        onChange={(selected) => updateFilter("vessel_type", selected)}
        placeholder="Vessel type/subtype"
      />
      <CountryDropdown
        selected={filters.vessel_flag}
        onChange={(country) => updateFilter("vessel_flag", country)}
        placeholder="Vessel flag"
      />
      <TypeDropdown
        multiple
        selectedValue={filters.vessel_status}
        onChange={(selected) => updateFilter("vessel_status", selected)}
        placeholder="Vessel status"
      />
      <DateRangeFilter
        compact
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
        label="Arrival time range"
      />
    </TableFilters>
  );
}
