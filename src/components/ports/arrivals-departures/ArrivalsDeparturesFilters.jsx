import { Input } from "@/components/ui/input";
import TableFilters from "@/components/shared/TableFilters";
import { Search } from "lucide-react";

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
    <TableFilters onSearch={onSearch} onReset={onReset}>

          <div className="col-span-full">
            <p className="mb-2 text-sm font-medium text-slate-700">
              Movement type
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { value: "all", label: "All movements" },
                { value: "arrival", label: "Arrived" },
                { value: "departure", label: "Departed" },
              ].map(({ value, label }) => (
                <Button
                  key={value}
                  type="button"
                  size="sm"
                  variant={movementType === value ? "default" : "outline"}
                  onClick={() => onMovementTypeChange(value)}
                  aria-pressed={movementType === value}
                >
                  {label}
                </Button>
              ))}
            </div>
          </div>


            <label className="block min-w-0">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">
                Search
              </span>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <Input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search"
                  aria-label="Search"
                  className="pl-9"
                />
              </div>
            </label>

            <label className="flex min-w-0 flex-col gap-1.5 text-sm">
              <span className="font-medium text-slate-700">Vessel name</span>
              <Input value={vesselName} onChange={(event) => setVesselName(event.target.value)} placeholder="Search vessel name" aria-label="Filter by vessel name" />
            </label>

            <label className="flex min-w-0 flex-col gap-1.5 text-sm">
              <span className="font-medium text-slate-700">Vessel type</span>
              <VesselTypeDropdown
                selected={vesselType}
                onChange={(selected) => setVesselType(selected ?? [])}
              />
            </label>

            <label className="flex min-w-0 flex-col gap-1.5 text-sm">
              <span className="font-medium text-slate-700">Vessel flag</span>
              <CountryDropdown
                selected={vesselFlag}
                onChange={(country) => setVesselFlag(country ?? "")}
              />
            </label>

            <label className="flex min-w-0 flex-col gap-1.5 text-sm">
              <span className="font-medium text-slate-700">
                Vessel status
              </span>
              <TypeDropdown
                multiple
                selectedValue={vesselStatus}
                onChange={setVesselStatus}
                placeholder="Select statuses"
              />
            </label>

            <label className="flex min-w-0 flex-col gap-1.5 text-sm">
              <span className="font-medium text-slate-700">IMO</span>
              <Input
                value={vesselImo}
                onChange={(event) => setVesselImo(event.target.value)}
                placeholder="Search IMO"
                aria-label="Search by vessel IMO"
               
              />
            </label>

            {movementType !== "departure" && (
              <DateRangeField
                label="Arrival time"
                from={arrivalDateFrom}
                to={arrivalDateTo}
                onFromChange={setArrivalDateFrom}
                onToChange={setArrivalDateTo}
              />
            )}

            {movementType !== "arrival" && (
              <DateRangeField
                label="Departure time"
                from={departureDateFrom}
                to={departureDateTo}
                onFromChange={setDepartureDateFrom}
                onToChange={setDepartureDateTo}
              />
            )}
    </TableFilters>
  );
}
