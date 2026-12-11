import TableFilters, { TableFilterInput } from "@/components/shared/TableFilters";
import { useLocale } from "@/context/LocaleContext";
import DateRangeFilter from "@/components/DateRangeFilter";
import ShipNameDropdown from "@/components/ShipNameDropdown";
import PortNameDropdown from "@/components/PortNameDropdown";
import VesselTypeDropdown from "@/components/ships/VesselTypeDropdown";

export default function VoyagesFilters({
  filters,
  departureRange,
  arrivalRange,
  updateFilter,
  setDepartureRange,
  setArrivalRange,
  handleSearch,
  handleReset,
}) {
  const { t } = useLocale();

  return (
    <TableFilters onSearch={handleSearch} onReset={handleReset}>
      <TableFilterInput
        value={filters.search ?? ""}
        onChange={(event) => updateFilter("search", event.target.value)}
        placeholder="Search"
        aria-label="Search"
      />
      <ShipNameDropdown
        selectedId={filters.vessel_id}
        onChange={(shipId) => updateFilter("vessel_id", shipId)}
        placeholder="Vessel name"
      />
      <TableFilterInput
        type="number"
        min="0"
        value={filters.vessel_imo}
        onChange={(event) => updateFilter("vessel_imo", event.target.value)}
        placeholder="IMO"
        aria-label="IMO"
      />
      <VesselTypeDropdown
        selected={filters.vessel_subtype ?? []}
        onChange={(value) => updateFilter("vessel_subtype", value)}
        placeholder="Vessel type/subtype"
      />
      <PortNameDropdown
        selectedId={filters.departure_port_id}
        onChange={(value) => updateFilter("departure_port_id", value)}
        placeholder={t("departurePortId", { defaultValue: "Select departure port" })}
      />
      <PortNameDropdown
        selectedId={filters.arrival_port_id}
        onChange={(value) => updateFilter("arrival_port_id", value)}
        placeholder={t("arrivalPortId", { defaultValue: "Select arrival port" })}
      />
      <DateRangeFilter
        compact
        label="Departure time range"
        dateRange={departureRange}
        onDateRangeChange={setDepartureRange}
      />
      <DateRangeFilter
        compact
        label="Arrival time range"
        dateRange={arrivalRange}
        onDateRangeChange={setArrivalRange}
      />
    </TableFilters>
  );
}
