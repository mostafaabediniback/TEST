import TableFilters, { TableFilterInput } from "@/components/shared/TableFilters";
import { Button } from "@/components/ui/button";
import VesselTypeDropdown from "@/components/ships/VesselTypeDropdown";
import CountryDropdown from "@/components/ships/CountryDropdown";
import TypeDropdown from "@/components/TypeDropdown";
import DateRangeField from "./DateRangeField";

export default function ArrivalsDeparturesFilters({
  movementType,
  onMovementTypeChange,
  search,
  setSearch,
  vesselName,
  setVesselName,
  vesselType,
  setVesselType,
  vesselFlag,
  setVesselFlag,
  vesselStatus,
  setVesselStatus,
  vesselImo,
  setVesselImo,
  arrivalDateFrom,
  setArrivalDateFrom,
  arrivalDateTo,
  setArrivalDateTo,
  departureDateFrom,
  setDepartureDateFrom,
  departureDateTo,
  setDepartureDateTo,
  onSearch,
  onReset,
}) {
  return (
    <TableFilters
      onSearch={onSearch}
      onReset={onReset}
      extra={
        [
          { value: "all", label: "All movements" },
          { value: "arrival", label: "Arrived" },
          { value: "departure", label: "Departed" },
        ].map(({ value, label }) => (
          <Button
            key={value}
            type="button"
            variant={movementType === value ? "default" : "outline"}
            onClick={() => onMovementTypeChange(value)}
            aria-pressed={movementType === value}
          >
            {label}
          </Button>
        ))
      }
    >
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
        selected={vesselType}
        onChange={(selected) => setVesselType(selected ?? [])}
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
      {movementType !== "arrival" && (
        <DateRangeField
          label="Departure time range"
          from={departureDateFrom}
          to={departureDateTo}
          onFromChange={setDepartureDateFrom}
          onToChange={setDepartureDateTo}
        />
      )}
      {movementType !== "departure" && (
        <DateRangeField
          label="Arrival time range"
          from={arrivalDateFrom}
          to={arrivalDateTo}
          onFromChange={setArrivalDateFrom}
          onToChange={setArrivalDateTo}
        />
      )}
    </TableFilters>
  );
}
