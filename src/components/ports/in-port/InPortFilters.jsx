import TableFilters, { TableFilterInput } from "@/components/shared/TableFilters";
import DateRangeFilter from "@/components/DateRangeFilter";
import TypeDropdown from "@/components/TypeDropdown";
import VesselTypeDropdown from "@/components/ships/VesselTypeDropdown";
import CountryDropdown from "@/components/ships/CountryDropdown";

export default function InPortFilters({
  search,
  setSearch,
  vesselName,
  setVesselName,
  vesselImo,
  setVesselImo,
  vesselFlag,
  setVesselFlag,
  vesselSubtype,
  setVesselSubtype,
  vesselStatus,
  setVesselStatus,
  arrivalRange,
  setArrivalRange,
  onSearch,
  onReset,
}) {
  return (
    <TableFilters onSearch={onSearch} onReset={onReset}>
      <TableFilterInput
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search"
        aria-label="Search"
      />
      <TableFilterInput
        value={vesselName}
        onChange={(event) => setVesselName(event.target.value)}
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
        selected={vesselSubtype}
        onChange={setVesselSubtype}
        placeholder="Vessel type/subtype"
      />
      <CountryDropdown
        selected={vesselFlag}
        onChange={(country) => setVesselFlag(country ?? "")}
        placeholder="Vessel flag"
      />
      <TypeDropdown
        multiple
        selectedValue={vesselStatus}
        onChange={setVesselStatus}
        placeholder="Vessel status"
      />
      <DateRangeFilter
        compact
        mode="range"
        dateRange={arrivalRange}
        onDateRangeChange={setArrivalRange}
        label="Arrival time range"
      />
    </TableFilters>
  );
}
